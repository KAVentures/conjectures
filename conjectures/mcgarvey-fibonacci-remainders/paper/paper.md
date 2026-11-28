# Asymptotics for Fibonacci and Lucas remainder sums

**Research draft — 28 November 2026.** Complete candidate proof of Gerald McGarvey's conjecture dated 14 July 2004 in OEIS A072523. Independent review and publication priority remain unconfirmed.

## Statement and theorem

Let $F_0=0,F_1=1,F_{n+2}=F_{n+1}+F_n$. The OEIS sequence A072523 counts the sum of remainders of $F_n$ divided by all smaller Fibonacci numbers greater than 1. Equivalently, set
$$a_n=\sum_{k=1}^{n-1}(F_n\bmod F_k).$$
The extra terms with divisor 1 vanish, so this is exactly the same sequence (including the initial zero values). McGarvey conjectured that $F_n/a_n\to\sqrt5/2$ and therefore $a_n/a_{n-1}\to\varphi=(1+\sqrt5)/2$.

More generally, fix a positive integer $P$, put $U_0=0,U_1=1,U_{n+2}=PU_{n+1}+U_n$, and define $A_n=\sum_{k=1}^{n-1}(U_n\bmod U_k)$. All moduli in this sum are positive. Write
$$D=\sqrt{P^2+4},\qquad \lambda=(P+D)/2,\qquad \mu=-\lambda^{-1}.$$

**Theorem.** For every fixed $P\ge1$,
$$A_n=\frac{2}{PD}U_n+O_P(\lambda^{n/2}).$$
Consequently $A_n/U_n=2/(PD)+O_P(\lambda^{-n/2})$, and $A_n/A_{n-1}\to\lambda$. For $P=1$ this proves both conjectured limits and the stronger exponential rate.

## Proof

### Exact remainders for large divisors

The classical characteristic-root formulas give $U_n=(\lambda^n-\mu^n)/D$ and $V_j=\lambda^j+\mu^j$, where the latter is an integer because it satisfies the same recurrence with $V_0=2,V_1=P$. Since $\lambda\mu=-1$, direct multiplication yields
$$V_jU_{n-j}=U_n+(-1)^jU_{n-2j}$$
whenever $1\le j<n/2$. For $n\ge4$ in this range, $n-j\ge3$ and $1\le n-2j<n-j$. Positivity and the recurrence imply $0<U_{n-2j}<U_{n-j}$: the only possible equality between distinct positive indices is $U_1=U_2=1$ when $P=1$, and the larger index here is at least 3. Thus
$$U_n\bmod U_{n-j}=\begin{cases}
U_{n-2j},&j\text{ odd},\\
U_{n-j}-U_{n-2j},&j\text{ even}.
\end{cases}$$
For $P=1,n=3,j=1$, the strict inequality fails, so the formula is not asserted at that index. The asymptotic proof only needs $n\ge4$.

### Decomposition

Let $m=\lfloor n/2\rfloor$ and $t=\lfloor(n-1)/2\rfloor$. The contribution from divisors with indices $1\le k\le m$ is nonnegative and at most $\sum_{k=1}^mU_k=O_P(\lambda^m)$ by the characteristic-root formula and the geometric sum. For $k>m$, write $j=n-k$, so $1\le j\le t$. The exact remainder formula gives
$$A_n=\sum_{\substack{1\le j\le t\\ j\ {\rm even}}}U_{n-j}+\sum_{j=1}^t(-1)^{j+1}U_{n-2j}+O_P(\lambda^{n/2}).$$

### Geometric sums

Put $r=\lambda^{-1}\in(0,1)$. In each of the two finite sums, the contributions of the conjugate root $\mu$ have bounded absolute sum, since the nonnegative exponents form distinct integers and $|\mu|<1$. Hence
$$A_n=\frac{\lambda^n}{D}\left(\sum_{\substack{1\le j\le t\\ j\ {\rm even}}}r^j+\sum_{j=1}^t(-1)^{j+1}r^{2j}\right)+O_P(\lambda^{n/2}).$$
The omitted tails on extension to infinite geometric series are $O_P(r^{t+1})$ in total, before multiplication by $\lambda^n/D$. Since $n-t-1=\lfloor n/2\rfloor$, this creates an error of order at most $\lambda^{n/2}$. The resulting coefficient is
$$\frac{r^2}{1-r^2}+\frac{r^2}{1+r^2}=\frac{2r^2}{1-r^4}=\frac{2}{\lambda^2-\lambda^{-2}}=\frac2{PD},$$
where $\lambda-\lambda^{-1}=P$ and $\lambda+\lambda^{-1}=D$. Finally $\lambda^n/D=U_n+O_P(\lambda^{-n})$, proving the theorem. Dividing by $U_n\sim\lambda^n/D$ gives the normalized estimate, which is positive in the limit. The ratio of consecutive remainder sums tends to $\lambda$ by combining the two normalized limits with $U_n/U_{n-1}\to\lambda$. Taking $P=1$ gives $F_n/a_n\to\sqrt5/2$ and $a_n/a_{n-1}\to\varphi$. QED.

## Credit and scope

Amarnath Murthy introduced the OEIS sequence in 2002; Gerald McGarvey posed the conjecture in 2004. The characteristic-root formulas and Lucas addition identities are classical; no novelty is claimed for them. The proposed contribution is the large-divisor remainder decomposition and its application to the conjectured constant, quantitative error, and fixed-parameter Lucas family. No optimality claim is made for the error term, nor is the estimate uniform over varying $P$. The checker compares the exact identity and remainder decomposition against direct integer arithmetic; it is supplementary to the analytical proof. See [source audit](../SOURCES.md) and [methodology](../METHODOLOGY.md).
