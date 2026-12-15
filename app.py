from dataclasses import dataclass

@dataclass
class AlignmentResult:
    a: str
    b: str
    score: int
    identity: float

def needleman_wunsch(a, b, match=2, mismatch=-1, gap=-2):
    n, m = len(a), len(b)
    dp = [[0]*(m+1) for _ in range(n+1)]
    move = [[None]*(m+1) for _ in range(n+1)]
    for i in range(1,n+1): dp[i][0]=dp[i-1][0]+gap; move[i][0]='U'
    for j in range(1,m+1): dp[0][j]=dp[0][j-1]+gap; move[0][j]='L'
    for i in range(1,n+1):
        for j in range(1,m+1):
            vals=[(dp[i-1][j-1]+(match if a[i-1]==b[j-1] else mismatch),'D'),
                  (dp[i-1][j]+gap,'U'),(dp[i][j-1]+gap,'L')]
            dp[i][j], move[i][j]=max(vals,key=lambda x:x[0])
    x,y=[],[]; i,j=n,m
    while i or j:
        mv=move[i][j]
        if mv=='D': x.append(a[i-1]); y.append(b[j-1]); i-=1; j-=1
        elif mv=='U': x.append(a[i-1]); y.append('-'); i-=1
        else: x.append('-'); y.append(b[j-1]); j-=1
    x=''.join(reversed(x)); y=''.join(reversed(y))
    identity=100*sum(p==q for p,q in zip(x,y))/max(1,len(x))
    return AlignmentResult(x,y,dp[n][m],identity)

def reverse_complement(s):
    return s.translate(str.maketrans('ACGT','TGCA'))[::-1]

def inversion_aware_align(reference, query, min_block=4):
    baseline=needleman_wunsch(reference,query)
    best=(baseline.score, query, None, baseline)
    for i in range(len(query)):
        for j in range(i+min_block, len(query)+1):
            candidate=query[:i]+reverse_complement(query[i:j])+query[j:]
            res=needleman_wunsch(reference,candidate)
            if res.score>best[0]: best=(res.score,candidate,(i,j),res)
    return baseline, best

if __name__=='__main__':
    ref='ACGTTGCAAGTCCGTA'
    # Create one known inversion in positions 4:10
    qry=ref[:4]+reverse_complement(ref[4:10])+ref[10:]
    before,best=inversion_aware_align(ref,qry)
    print('Reference:',ref) ; print('Query:',qry)
    print('Before score/identity:',before.score,round(before.identity,1))
    print('Detected block:',best[2])
    print('After score/identity:',best[3].score,round(best[3].identity,1))
    print('Corrected query:',best[1])
