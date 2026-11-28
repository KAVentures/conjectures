# Counterexamples to a determinant inequality of Goldberger and Neumann (2004)

AI-assisted research draft, 28 November 2026. Human authorship and independent review pending.

## Abstract

An explicit three-dimensional nonsingular stochastic matrix contradicts inequality (1.11) of Goldberger and Neumann's Conjecture 1.10 (2004). The same example contradicts their Theorem 1.5 and the determinant assertion of Theorem 1.9. A continuous family of counterexamples and a concrete failure of an equality in the proof of Lemma 1.4 are given. No claim is made about the separate eigenvalue inequality (1.12) or priority.

## 1. Statement

In [1], p. 775, equation (1.3) defines the signed coefficients by $p_A(x)=\det(xI-A)=x^n+\sum_{j=1}^n a_j(A)x^{n-j}$. On p. 779, equation (1.11) asserts that for a nonnegative matrix with positive spectral radius $\rho$ and $k$ nonzero eigenvalues $\lambda_1,\ldots,\lambda_k$ counted with multiplicity,

$$
\prod_{j=1}^k(x-\lambda_j)+\sum_{j=1}^{k-1}\rho^{k-2j}|a_j(A)|(x-\rho)^j\le x^k-\rho^k\qquad (x\ge\rho).
$$

We work entirely at $\rho=1$, so no ambiguity concerning powers of $\rho$ arises.

## 2. Counterexample and family

**Proposition.** For every real $t$ with $0<t<1$, the row-stochastic matrix

$$
A_t=\begin{pmatrix}0&1&0\\0&0&1\\1-t&t&0\end{pmatrix}
$$

violates (1.11) at every real $x>2$.

**Proof.** Each entry is nonnegative and each row has sum one. The all-ones vector is an eigenvector with eigenvalue one, and the maximum absolute row sum bounds the spectral radius above by one. Thus $\rho=1$. Expanding the determinant gives

$$
p_{A_t}(x)=x^3-tx-(1-t)=(x-1)(x^2+x+1-t).
$$

Its constant coefficient is nonzero, so $n=k=3$. The first two signed coefficients are $a_1=0$ and $a_2=-t$. Subtracting the right side of (1.11) from the left gives

$$
[x^3-tx-(1-t)+t(x-1)^2]-(x^3-1)
=t(x-1)(x-2)>0.
$$

This proves the proposition. In particular at $t=1/2$ and $x=3$, the determinant equals 25, the coefficient correction equals 2 and the proposed upper bound equals 26. The asserted inequality is $27\le26$, false. The graph of positive entries is strongly connected and contains cycles of lengths two and three, so the matrix is also irreducible and primitive.

## 3. Consequences and proof audit

For $k=n=3$ and $\rho=1$, equation (1.11) coincides with equation (1.6) (Theorem 1.5, p. 777) and the first assertion of Theorem 1.9 (p. 779). Both fail for the same witness. In Lemma 1.4 (p. 776), choose $\varepsilon_2=-1$; its asserted bound likewise fails.

The rank-reduction step of the proof of Lemma 1.4 equates a sum of coefficients through order $r-1$ of $Q=BA$ with a sum through order $n-1$ of $P=AB$, where $r$ is the rank of $P$. The coefficient of order $r$ need not vanish. For a concrete deterministic row-stochastic matrix use $P=A_1$. Factor it as $P=UV$ where

$$
U=\begin{pmatrix}1&0\\0&1\\1&0\end{pmatrix},
\quad V=\begin{pmatrix}0&1&0\\0&0&1\end{pmatrix}.
$$

Then $VU=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $r=2$, and the characteristic polynomials are $x^3-x$ and $x^2-1$. The sum through order $r-1$ is zero, while the sum through order $n-1$ contains the term $-\varepsilon_2(x-1)^2$. Thus the asserted equality fails when $x>1$. This identifies a specific proof defect independently of the nonsingular counterexample. At $x=3$ this singular example also violates (1.6), since $24+4>26$; it is not used as a witness to (1.11), where $k=2$ for this example.

## 4. Scope

This refutes the conjunction in Conjecture 1.10 by disproving its first assertion, but does not disprove its second assertion (1.12), the separate Conjecture 1.7, Corollary 1.6, or the second assertion of Theorem 1.9. Indeed for the nonsingular family the derivative $p'_{A_t}(1)=3-t\le3$, consistent with (1.12). The weaker Boyle–Handelman determinant inequality (1.2) is not contradicted; it was proved by Goldberger and Neumann in 2009 [2]. The present result concerns the literal printed strengthening, not any intended or subsequently corrected formulation.

## References

[1] A. Goldberger and M. Neumann, An improvement of an inequality of Fiedler leading to a new conjecture on nonnegative matrices, Czechoslovak Mathematical Journal 54 (2004), 773–780. https://dml.cz/handle/10338.dmlcz/127928

[2] A. Goldberger and M. Neumann, An upper bound on the characteristic polynomial of a nonnegative matrix leading to a proof of the Boyle–Handelman conjecture, Proceedings of the American Mathematical Society 137 (2009), 1529–1538.
