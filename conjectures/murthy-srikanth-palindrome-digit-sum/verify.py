"""Exact witnesses for A084017. Python 3.8+, standard library only."""
from math import gcd


def params(n):
    m=n; a=b=0
    while m%2==0: a+=1; m//=2
    while m%5==0: b+=1; m//=5
    z=min(a,b); s=max(a,b)-z; L=n-z; t=max(1,s)
    h=gcd(m,81*(11 if L%2==0 else 1))
    return a,b,m,z,s,L,t,h


def verify(n,p):
    assert len(p)==n and p[0]!='0'
    assert sum(map(int,p))%n==0
    v=0
    for d in p: v=(10*v+int(d))%n
    assert v==0
    q=p.rstrip('0') if n%10==0 else p
    assert q==q[::-1]


def finite(n):
    a,b,m,z,s,L,t,h=params(n)
    # Bit j of row i denotes reachable (digit sum mod n, value mod n)=(i,j).
    mask=(1<<n)-1
    layers=[[1]+[0]*(n-1)]; weights=[]
    for i in range((L+1)//2):
        c=pow(10,i+z,n)
        central=(i==L-1-i)
        if not central: c=(c+pow(10,L-1-i+z,n))%n
        w=1 if central else 2
        weights.append((c,w)); new=[0]*n
        for d in range(1 if i==0 else 0,10):
            v=c*d%n; ds=w*d%n
            for j,row in enumerate(layers[-1]):
                if row:
                    new[(j+ds)%n]|=((row<<v)|(row>>(n-v)))&mask
        layers.append(new)
        if new[0]&1:break
    assert layers[-1][0]&1, n
    digits=[0]*((L+1)//2); r=q=0
    for i in range(len(weights)-1,-1,-1):
        c,w=weights[i]
        for d in range(1 if i==0 else 0,10):
            rr=(r-c*d)%n; qq=(q-w*d)%n
            if (layers[i][qq]>>rr)&1:
                digits[i]=d; r,q=rr,qq;break
        else: raise AssertionError('backtrack')
    assert r==q==0
    p=''.join(map(str,digits+digits[:L//2][::-1]))+'0'*z
    verify(n,p);return p


def construct(n):
    a,b,m,z,s,L,t,h=params(n); M=m//h; W=M-1
    suffix=str(2**(a-z)*5**(b-z) if s else 1).zfill(t)
    assert len(suffix)==t and suffix[-1]!='0'
    digits=[0]*((L+1)//2)
    digits[:t]=list(map(int,suffix[::-1]))
    R=L//2-t; J=(W+8)//9; start=t
    if L%2==0 and start%2!=(L//2)%2:start+=1
    assert start+4*J<=L//2
    groups=[]; remaining=W
    for i in range(start,start+4*J,4):
        cap=min(9,remaining);remaining-=cap
        assert cap>0
        digits[i+1]=digits[i+3]=cap
        groups.extend([(i,cap),(i+2,cap)])
    assert remaining==0
    reserved=set(range(start,start+4*J)); free=[i for i in range(t,L//2) if i not in reserved]
    need=(-sum(digits))%(n//gcd(n,2))
    assert need<=9*len(free)
    for i in free:
        digits[i]=min(9,need);need-=digits[i]
    assert need==0
    # P/h modulo M. Work modulo m, where every baseline and increment is divisible by h.
    coeff=[(pow(10,i,m)+pow(10,L-1-i,m))%m for i in range(L//2)]
    base=sum(d*c for d,c in zip(digits,coeff))%m
    assert base%h==0
    target=(-base//h)%M
    prev={0:None}
    for index,(i,cap) in enumerate(groups):
        dif=(coeff[i]-coeff[i+1])%m
        assert dif%h==0
        w=dif//h
        if index%2==0:
            other=(coeff[i+2]-coeff[i+3])%m
            assert other%h==0 and gcd(gcd(w,other//h),M)==1
        for _ in range(cap):
            if target in prev:break
            for r in list(prev):
                nr=(r+w)%M
                if nr not in prev:prev[nr]=(r,i)
        if target in prev:break
    assert target in prev
    r=target
    while r:
        r0,i=prev[r];digits[i]+=1;digits[i+1]-=1;r=r0
    assert all(0<=d<=9 for d in digits)
    p=''.join(map(str,digits+digits[:L//2][::-1]))+'0'*z
    verify(n,p);return p

if __name__=='__main__':
    for n in range(1,128):finite(n)
    for n in range(128,1001):construct(n)
    print('PASS: 127 required finite witnesses and 873 additional constructive witnesses')
