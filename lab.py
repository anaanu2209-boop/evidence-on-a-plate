"""Food evidence atlas · local analysis of the bundled research snapshot."""
from functools import lru_cache
from pathlib import Path
ROOT = Path(__file__).resolve().parent
# Each entry is one question answered by a published endpoint, not a pooled effect.
RECORDS=[
 ('salmon','exposure','blood','weeks','N1','Plasma fatty acids','19 participants · four weeks','Total n-3 was 8.03% and 9.21% at the two higher study portions.'),
 ('salmon','inflammation','blood','weeks','N1','hsCRP and IL-6','19 participants · four weeks','Measured in the crossover trial. No health classification inferred.'),
 ('broccoli','exposure','blood','acute','N2','Sulforaphane availability','8 men · single meal','Raw and cooked broccoli differed in reported bioavailability (37% vs 3.4%).'),
 ('broccoli','rna','gastric','acute','N3','Gastric gene expression','16 participants · six hours','Only four participants in the array subset. Results differed by broccoli preparation.'),
 ('sprouts','hdac','blood','acute','N4','PBMC HDAC activity','Human substudy · hours','The study reported lower activity at three and six hours. This is not a DNA methylation assay.'),
 ('oil','rna','adipose','weeks','N5','Adipose RNA array','11 people · six weeks','Fish oil and placebo in a crossover. See project 007 for aggregate analysis.')
]

def atlas(food,outcome,tissue,window):
    rows=[]
    for item,endpoint,location,time,ref,label,design,result in RECORDS:
        exposure=item==food
        matches=endpoint==outcome
        same_site=tissue in ('any',location)
        same_time=window in ('any',time)
        family=item in (('salmon','oil') if food in ('salmon','oil') else ('broccoli','sprouts'))
        status=('Direct record' if exposure and matches and same_site and same_time else
                'Other context' if exposure and matches else
                'Other endpoint' if exposure else 'Other preparation' if family else 'Other food')
        rows.append(dict(item=item,endpoint=endpoint,location=location,window=time,
                         ref=ref,label=label,design=design,result=result,status=status,
                         family=int(family),same_food=int(exposure),same_endpoint=int(matches),
                         direct=int(status=='Direct record')))
    rows.sort(key=lambda r:(-r['direct'],-r['same_food'],-r['family'],-r['same_endpoint']))
    return dict(rows=rows,direct=sum(r['direct'] for r in rows),
                source='Manually curated study endpoints N1–N5. No individual prediction.')


OPTIONS = {
    "atlas": {
        "food": [
            "salmon",
            "broccoli",
            "sprouts",
            "oil"
        ],
        "outcome": [
            "rna",
            "exposure",
            "inflammation",
            "hdac",
            "methylation",
            "mirna"
        ],
        "tissue": [
            "any",
            "blood",
            "gastric",
            "adipose"
        ],
        "window": [
            "any",
            "acute",
            "weeks"
        ]
    }
}
RUNNERS = {"atlas": atlas}

@lru_cache(maxsize=24)
def run(project,query=()):
    opts = OPTIONS[project]
    if len(dict(query))!=len(query) or set(dict(query))-set(opts):
        raise ValueError('Unexpected or repeated control')
    values = {}
    for key,choices in opts.items():
        raw = dict(query).get(key,str(choices[0]))
        matches = [v for v in choices if str(v)==raw]
        if not matches:
            raise ValueError('Invalid value for '+key)
        values[key] = matches[0]
    result = RUNNERS[project](**values)
    return dict(result,project=project,parameters=values,version='2.0')
