# Square-root lower bounds for arithmetic permutation discrepancy

**AI-assisted draft; classical-method note, priority unresolved.**

## Setting

For a permutation $\sigma$ of $\{0,\ldots,p-1\}$ let $D(\sigma)$ be the maximum of $|\#\{s\in I:\sigma(s)\in J\}-|I||J|/p|$ over intervals $I,J$. For an odd prime $p$, primitive root $g$ and $a\ne0\bmod p$, define $\rho(0)=0,\rho(s)=ag^s\bmod p$ for $s=1,\ldots,p-1$, and $\lambda_a(0)=0,\lambda_a(s)=a/s\bmod p$ for $s\ne0$. Cooper's Theorems 3.13 and 3.15 give upper bounds $O(\sqrt p\log^2p)$ and the following remarks conjecture optimality up to logarithmic factors.

## Theorem

For every odd prime $p$ and admissible $a,g$,
$$D(\rho)\ge(\sqrt p-1)/(4\pi^2),\qquad \max_{a\ne0}D(\lambda_a)\ge p/(4\pi^2\sqrt{p-1}).$$
Together with Cooper's upper bounds these establish exponent $1/2$ uniformly for exponentiation and in the worst-case sense for inversion. No pointwise-in-$a$ inversion lower bound is claimed.

## Proof

For functions $f,h$ on the ordered residues write $V(f)=\sum_{s=0}^{p-2}|f(s+1)-f(s)|$. Set $A_{st}=\mathbf1_{\sigma(s)=t}-1/p$. Row and column sums vanish. Write $f(s)=f(p-1)+\sum_{u=s}^{p-2}(f(u)-f(u+1))$ and similarly for $h$. Expanding, terms containing a constant vanish; the remaining double sum uses prefix rectangle sums of $A$, each bounded by $D(\sigma)$. Hence
$$|\sum_s f(s)h(\sigma(s))-p^{-1}\sum_s f(s)\sum_t h(t)|\le D(\sigma)V(f)V(h).$$

For exponentiation choose $f(s)=e^{2\pi i s/(p-1)}$, $h(t)=e^{2\pi it/p}$. The variations are at most $2\pi$ each and $\sum h=0$. Define the nontrivial multiplicative character $\chi(g)=e^{2\pi i/(p-1)}$. Then the weighted sum is $1+\sum_{x\ne0}\chi(x)e^{2\pi iax/p}$, whose magnitude is at least $\sqrt p-1$ by the classical Gauss sum identity. For completeness, the squared magnitude of the Gauss sum is $\sum_{u\ne0}\chi(u)\sum_{y\ne0}e^{2\pi ia(u-1)y/p}=(p-1)-\sum_{u\ne0,u\ne1}\chi(u)=p$. This proves the first inequality.

For inversion let $e_p(x)=e^{2\pi ix/p}$ and $T(a)=1+\sum_{x\ne0}e_p(x+a/x)$. This is the Fourier transform of $b(0)=1,b(y)=e_p(1/y)$ for $y\ne0$. Parseval gives $\sum_a|T(a)|^2=p^2$ since $|b(y)|=1$. Also $T(0)=0$. Thus some nonzero $a$ has $|T(a)|\ge p/\sqrt{p-1}$. Apply the prefix-rectangle inequality with $f=h=e_p$ to prove the second bound. QED.

## References

J. N. Cooper, *Quasirandom Arithmetic Permutations*, arXiv:math/0310384v2, §3.2, pp. 9–10; J. Number Theory 114 (2005). https://arxiv.org/abs/math/0310384

Related literature includes *Distributing Points on the Torus via Modular Inverses* (2021), https://academic.oup.com/qjmath/article/73/1/01/6168578; *On the distribution of modular inverses from short intervals* (2023), https://doi.org/10.1112/mtk.12224; and *Triple sums of Kloosterman sums and the discrepancy of modular inverses* (2025), https://doi.org/10.1112/jlms.70291 (different averaging setup). These are prior-art leads, not evidence that the present statements are first results. No comprehensive citation audit was completed. Standard Fourier techniques may make these consequences already known. The finite checker checks an integer form of Fourier orthogonality and interval discrepancy lower bounds with a deliberately weaker rational constant; it cannot establish priority or the asymptotic claim.
