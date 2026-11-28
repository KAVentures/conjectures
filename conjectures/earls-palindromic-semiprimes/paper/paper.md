# Palindromic semiprimes with restricted factor digits

**AI-assisted research draft — 28 November 2026.** Complete candidate proof; exact conjecture-comment date, independent review and publication priority remain unconfirmed.

## Abstract

Let $N=pq$ be a decimal palindrome with both prime factors palindromic, counted with multiplicity. Jason Earls's OEIS A084189 (entry dated June 20, 2003) conjectures that the minimum digit appearing in either factor is at most 3. We prove that it is at most 2 except for $N=9$. In fact, if neither factor contains 0 or 1, all such products are exactly $4,6,9$, or $2q$ with a multidigit palindromic prime $q$ using digits 2,3,4 only, or $3q$ with a multidigit palindromic prime $q$ using digits 2,3 only. A general-base leading-digit obstruction and a carry criterion are also given.

## 1. Statement and scope

A046376 consists of palindromes with exactly two palindromic prime factors, counted with multiplicity and with no other prime factors. A084189 records the minimum digit of those factors, and explicitly conjectures that no term exceeds 3. Its author field is Jason Earls, June 20, 2003; the exact date of the undated conjecture comment has not been recovered. The OEIS entry cites an older Journal of Recreational Mathematics problem about composite palindromes whose prime factors have digits greater than 3. We prove the semiprime statement only, not the unrestricted composite problem.

Define $m(N)$ as the minimum decimal digit in the two factors. We show $m(N)\le2$ for every $N\ne9$, and $m(9)=3$.

## 2. Two multidigit factors are impossible under the digit restriction

In base $b$, every even-length palindrome is divisible by $b+1$, by substituting $b\equiv-1\pmod{b+1}$ into its digit expansion and pairing reflected digits. Thus in decimal every palindromic prime other than 11 has odd length.

Assume $p$ and $q$ are multidigit palindromic primes and neither contains 0 or 1. Neither equals 11, and their lengths $L,M$ are odd and at least three. Their leading digits equal their final digits, so by primality and the digit restriction they belong to $\{3,7,9\}$. Their second digits are at least 2. Hence
$$p\ge3.2\cdot10^{L-1},\qquad q\ge3.2\cdot10^{M-1}.$$
Their product lies between $10^{L+M-1}$ and $10^{L+M}$, with strict upper inequality, because $3.2^2=10.24>10$. It therefore has exactly $L+M$ digits, an even number. If palindromic, it is divisible by 11, forcing one prime factor to be 11, a contradiction. Thus at least one factor has one digit.

## 3. Carry criterion in any base

Let $Q$ have $L$ base-$b$ digits $a_i$, indexed from the units position, and let $1\le k<b$ be an integer. Assume $Q$ is palindromic. Then $kQ$ is palindromic and has length $L$ if and only if $ka_i<b$ for every $i$.

For necessity, write the output digits as $u_i$ and carries as $c_i$, with $c_0=c_L=0$ by the unchanged length. The usual multiplication recurrence is
$$ka_i+c_i=u_i+bc_{i+1},\qquad 0\le i<L.$$
The carries are nonnegative integers. Palindromicity of both numbers implies $a_i=a_{L-1-i}$ and $u_i=u_{L-1-i}$. Subtracting the reflected equations gives
$$c_i-c_{L-1-i}=b(c_{i+1}-c_{L-i}).$$
If the outer carries $c_i$ and $c_{L-i}$ are zero, this reads $-c_{L-1-i}=bc_{i+1}$, so both new inward carries are zero. Starting with $i=0$ and proceeding inward establishes that every carry is zero, including any center carry. Thus $u_i=ka_i<b$. Conversely, if each $ka_i<b$, the multiplication is carry-free, its output digits are symmetric and the leading digit is nonzero, giving the same length and a palindrome. This proves the equivalence.

Related decimal carry arguments already appear in the 2002 Harvard-MIT Mathematics Tournament team solutions, problems 2 and 3. We do not claim priority for this elementary method.

## 4. Exact classification and sharpness

By Section 2 assume $p\in\{2,3,5,7\}$. If $q$ also has one digit, checking all unordered pairs gives precisely $4=2^2$, $6=2\cdot3$, and $9=3^2$ as palindromic products.

Otherwise $q$ has odd length $M\ge3$ since it excludes 1 and cannot equal 11. Multiplication by a single digit yields length $M$ or $M+1$. The latter would be an even-length palindrome divisible by 11, impossible. By Section 3, every digit $d$ of $q$ therefore satisfies $pd\le9$. Since $d\ge2$, the possibilities are:
- $p=2$: digits of $q$ are drawn from $\{2,3,4\}$.
- $p=3$: digits of $q$ are drawn from $\{2,3\}$.
- $p=5$ or $7$: impossible.

Conversely, for either allowed multidigit family the multiplication is carry-free and palindromic. This proves the classification, with the primality and palindromicity of $q$ retained as hypotheses. If $m(N)\ge3$, the one-digit cases leave only 9. In the multidigit cases only $p=3$ could qualify, but then $q$ would consist entirely of the digit 3, a composite number because it is divisible by 3 and exceeds 3. Thus 9 is the sole exception and the original upper bound of 3 follows. The improved bound of 2 away from 9 is attained already at 4 and 6, and at multidigit examples such as $64646=2\cdot32323$ and $96969=3\cdot32323$. QED.

## 5. Arbitrary-base leading-digit obstruction

Let $p,q$ be palindromic primes in base $b\ge2$ with neither prime dividing $b+1$, and assume $pq$ is palindromic. Both lengths $L,M$ must be odd by the even-palindrome divisibility identity. If their leading digits $u,v$ satisfy $uv\ge b$, then
$$b^{L+M-1}\le uvb^{L+M-2}\le pq<b^{L+M}.$$
The product has even length $L+M$, so $b+1\mid pq$. But neither prime divides $b+1$, implying $\gcd(pq,b+1)=1$, impossible. Therefore $uv<b$ and $\min(u,v)\le\lfloor\sqrt{b-1}\rfloor$. This obstruction is only a necessary condition, not a classification of all products in arbitrary bases.

## 6. Reproducibility

The checker generates all palindromes of one through seven digits with no 0 or 1 by enumerating their first halves and reflecting them. It determines primality by exact trial division, then compares every unordered prime pair (including squares) against the full classification. All products are below $10^{14}$ and exactly representable in JavaScript safe integer arithmetic. It also checks the carry criterion independently by comparing actual base strings and individual digit products for palindromic inputs up to 3000, bases 2 through 16, and every positive one-digit multiplier. These finite tests corroborate the proof, not replace it.

## References and limitations

- Jason Earls, OEIS A084189, https://oeis.org/A084189 (entry June 20, 2003; undated conjecture comment). A046376, https://oeis.org/A046376, defines the semiprime scope. The older JRM problem cited by Earls has broader wording, and is not claimed solved.
- OEIS Wiki conjecture list, https://oeis.org/wiki/Talk:Conjectures/List .
- Harvard-MIT Mathematics Tournament, 2002 team event solutions, problems 2–3, https://hmmt-archive.s3.amazonaws.com/tournaments/2002/feb/team/solutions.pdf (related decimal carry arguments).
- Even-palindrome divisibility is classical; see https://mathworld.wolfram.com/PalindromicPrime.html .

The candidate contribution is the exact decimal restricted-digit classification and application to Earls's semiprime conjecture. The elementary ingredients have prior related uses. No earlier identical classification was found in the bounded searches, but specialist databases, the historical JRM problem and full OEIS revision history were not exhaustively audited. No independently certified priority, comment age or peer review is claimed.
