"""Compare two Search Console Web query CSV exports from matching windows."""
import argparse
import csv
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('before', type=Path)
parser.add_argument('after', type=Path)
parser.add_argument('report', type=Path)
args = parser.parse_args()

def data(path):
    with path.open(encoding='utf-8-sig', newline='') as source:
        rows = csv.DictReader(source)
        if not {'Top queries','Clicks','Impressions','Position'} <= set(rows.fieldnames or []):
            raise ValueError('Choose the Queries.csv from a Search Console export')
        return {row['Top queries']: row for row in rows}

old, new = data(args.before), data(args.after)
def metrics(row):
    if not row:
        return [''] * 4
    count = int(row['Impressions'])
    clicks = int(row['Clicks'])
    return [clicks, count, round(clicks * 100 / count, 3) if count else '', row['Position']]

with args.report.open('x', encoding='utf-8-sig', newline='') as out:
    writer = csv.writer(out)
    writer.writerow(['Query'] + [f'{period} {metric}' for period in ('Before','After') for metric in ('clicks','impressions','CTR %','position')] + ['Click change','Impression change'])
    for query in sorted(old.keys() | new.keys()):
        a, b = metrics(old.get(query)), metrics(new.get(query))
        delta = [b[i]-a[i] for i in (0,1)] if query in old and query in new else ['', '']
        name = "'" + query if query.lstrip().startswith(('=', '+', '-', '@')) else query
        writer.writerow([name, *a, *b, *delta])
