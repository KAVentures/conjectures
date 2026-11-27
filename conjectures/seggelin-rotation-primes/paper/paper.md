# A sharp bound on prime-preserving rotate-and-add iterations

**AI-assisted research draft.** Independent mathematical review and publication priority pending. The sequence entry dates to 2003; the precise date of the conjecture comment has not been recovered.

## Abstract

For the operation that swaps the equal-length outer digit blocks of an integer (keeping a central digit fixed when present) and adds the result to the original integer, we prove that at most four consecutive prime-preserving iterations are possible in decimal notation. This proves Conjecture 2 of OEIS A086004. A previously recorded four-iteration example shows sharpness. More generally, in any even integer base $r\ge4$, at most $1+\lfloor\log_2 r\rfloor$ consecutive iterations can preserve primality.

## Definition and source

In base $r$, let $R(n)$ be the integer obtained by exchanging the two equal-length outer blocks of the canonical base-$r$ digit string, leaving the central digit in place if its length is odd. Leading zeros of the rotated string are allowed and ignored when interpreting its numerical value. At the next iteration use the canonical expansion again. Define $T(n)=n+R(n)$. An $L$-iteration prime chain means that $p_0,\dots,p_L$ are all prime, with $p_{i+1}=T(p_i)$.

OEIS A086004, entered by Chuck Seggelin on July 7, 2003, contains Conjecture 2, the assertion that no five-iteration prime chain exists in decimal. The indexed source and OEIS conjecture list confirm the statement; the primary page and revision history were not accessible during this upload. The entry date is not a certified conjecture-comment date.

## Theorem

For even $r\ge4$, every prime chain has length $L\le1+\lfloor\log_2 r\rfloor$. For $r=10$ equality occurs.

## Proof

A prime with an even number $2k$ of digits cannot have a prime successor: put $b=r^k$, write $p=bA+B$ with $1\le A<b$ and $0\le B<b$. Then $R(p)=bB+A$ and $T(p)=(b+1)(A+B)$. Primality of the product would require $A+B=1$, hence $A=1,B=0$, making $p=b$ composite since $r$ is even and at least 4. In base ten this factorization is credited to Richard J. Mathar's 2009 OEIS comment. A single-digit prime also cannot have a prime successor since $T(p)=2p$.

Consider a prime chain of length $L\ge2$ (smaller lengths satisfy the bound). Every $p_i$ for $0\le i<L$ must have odd digit length at least 3. Also $R(n)>0$ for every positive $n$, and for a number of $d$ digits both $n$ and $R(n)$ are less than $r^d$. Thus $n<T(n)<2r^d\le r^{d+1}$, so the digit length never decreases and increases by at most one. Since the first $L$ primes have odd length, they all have the same length $2k+1$, $k\ge1$. The last prime $p_L$ may have even length; no assumption on its length is needed.

Put $b=r^k$. For $0\le i<L$, write
$$p_i=rbA_i+bc_i+B_i,\quad 0\le c_i<r,\quad 1\le A_i<b,\quad 0\le B_i<b,$$
and set $S_i=A_i+B_i$. Then
$$p_{i+1}=(rb+1)S_i+2bc_i.$$
For $0\le i\le L-2$ the successor has unchanged length, so $S_i<b$ (otherwise $p_{i+1}\ge(rb+1)b>rb^2$). Define $e_i=\lfloor2c_i/r\rfloor\in\{0,1\}$. Because $S_i<b$, the displayed expression gives the exact block expansion
$$A_{i+1}=S_i+e_i,\quad c_{i+1}=2c_i-re_i,\quad B_{i+1}=S_i.$$
The leading block is valid because the successor has the same length. In particular $S_{i+1}=2S_i+e_i$. As $b$ is even, $p_{i+2}\equiv S_{i+1}\equiv e_i\pmod2$, including the case $i=L-2$ when the final successor may grow in length. Every prime in the chain exceeds 2 because its starting prime has at least three digits and the values increase. Thus $e_i=1$ for each $0\le i\le L-2$.

During these $L-1$ consecutive carries, $c_{i+1}=2c_i-r$ and $c_0\le r-1$, whence $c_i\le r-2^i$ by induction. The last carry needs $c_{L-2}\ge r/2$, forcing $2^{L-2}\le r/2$, or equivalently $2^{L-1}\le r$. Therefore $L\le1+\lfloor\log_2 r\rfloor$. This proves the claimed upper bound and the decimal conjecture. QED.

## Sharpness in decimal

The known four-iteration example (four-rotation primes are recorded in OEIS A261458, credited to Chai Wah Wu in A086004's 2015 comment) is
$$10010905789\to15800815799\to31600631599\to63200263199\to126399526399\to652798652798.$$
The first five entries are prime, the sixth even and greater than 2. The companion verifier checks each rotation and primality by exact trial division. The witness is not claimed as a new discovery, nor is minimality claimed. Sharpness in other bases is not asserted.

## References and limitations

- Chuck Seggelin, OEIS A086002, A086003 and A086004, https://oeis.org/A086004 ; internal format https://oeis.org/A086004/internal.
- Richard J. Mathar, May 27, 2009 comment on the even-length factorization, OEIS A086004.
- Chai Wah Wu, August 20, 2015 comment on four-rotation primes, OEIS A086004; list OEIS A261458, https://oeis.org/A261458.
- *Rotate and Add*, Mathematical Meanderings, January 2023, https://voodooguru23.blogspot.com/2023/01/rotate-and-add.html — reports no known five-iteration example and attributes a six-iteration obstruction to A261458 comments.
- OEIS Wiki conjecture list, https://oeis.org/wiki/Talk:Conjectures/List , which explicitly lists Conjecture 2.

Earlier complete proofs may exist in inaccessible OEIS A261458 comments. The candidate contribution is the parity/carry argument, decimal upper bound and even-base extension, not the even-length factorization or the witness. The finite checker corroborates the algebra and sharpness, not universal validity or priority. Neither the conjecture-comment age nor novelty is independently certified.
