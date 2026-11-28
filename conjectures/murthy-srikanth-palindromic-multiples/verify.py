from math import gcd

# Build a length-n string; when 10 divides n, allow zero padding on the left
# in the palindrome test, equivalently append v trailing zeros to a palindrome.
def parameters(n):
    m=n; a=b=0
    while m%2==0: a+=1; m//=2
    while m%5==0: b+=1; m//=5
    v=min(a,b); s=max(a,b)-v; t=max(1,s)
    L=n-v
    h=11 if L%2==0 and m%11==0 else 1
    return a,b,m,v,s,t,L,h

def verify(n, p):
    assert len(p)==n and p[0]!='0'
    r=0
    for d in p: r=(10*r+int(d))%n
    assert r==0
    assert (p==p[::-1] if n%10 else p.rstrip('0')==p.rstrip('0')[::-1])

def small(n):
    _,_,_,v,_,_,L,_=parameters(n)
    # Dynamic programming over palindrome digit assignments.
    w=[(pow(10,i,n)+pow(10,L-1-i,n))*pow(10,v,n)%n if i!=L-1-i else pow(10,i+v,n) for i in range((L+1)//2)]
    states={0:''}
    for i,c in enumerate(w):
        nxt={}
        for r,p in states.items():
            for d in range(1 if i==0 else 0,10):
                nxt.setdefault((r+c*d)%n,p+str(d))
        states=nxt
    half=states[0]; p=half+half[:L//2][::-1]+'0'*v
    verify(n,p);return p

def construct(n):
    a,b,m,v,s,t,L,h=parameters(n)
    mod=m//h
    suffix=str(2**(a-v)*5**(b-v) if s else 1).zfill(t)
    # For 2**s or 5**s with s>=1, its decimal representation fits s digits.
    assert len(suffix)==t and suffix[-1]!='0'
    low=[0]*L
    for j,d in enumerate(reversed(suffix)):
        low[j]=low[L-1-j]=int(d)
    assert low[-1]>0
    w=[(pow(10,i,m*h)+pow(10,L-1-i,m*h))%(m*h) for i in range(L//2)]
    # Each free pair coefficient is divisible by h, as is the baseline.
    base=0
    for d in reversed(low):base=(10*base+d)%(m*h)
    assert base%h==0
    assert all(c%h==0 for c in w)
    J=(L//2-t)//2
    assert 9*J>=mod-1
    for j in range(t,t+2*J,2):
        assert gcd(gcd(w[j]//h,w[j+1]//h),mod)==1
    # Optional digit increases, keeping predecessor for newly reached residues.
    target=(-base//h)%mod
    prev={0:None}
    for j in range(t,L//2):
        c=w[j]//h%mod
        for _ in range(9):
            if target in prev:break
            for r in list(prev):
                nr=(r+c)%mod
                if nr not in prev:prev[nr]=(r,j)
        if target in prev:break
    assert target in prev
    r=target
    while r:
        r0,j=prev[r];low[j]+=1;low[L-1-j]+=1;r=r0
    assert all(0<=d<=9 for d in low)
    p=''.join(map(str,reversed(low)))+'0'*v
    verify(n,p);return p

if __name__=='__main__':
    for n in range(1,24): print(n,small(n))
    for n in range(24,1001):
        p=construct(n)
        if n>=64:
            a,b,m,v,s,t,L,h=parameters(n)
            free=L//2-t-2*((m//h-1+8)//9)
            assert 8*free>=n
    print('PASS: 23 finite cases, 977 constructed witnesses, 937 exponential parameter checks')
