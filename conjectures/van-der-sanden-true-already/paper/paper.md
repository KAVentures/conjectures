# A universal obstruction to the “True Already” digit-count rule

**AI-assisted research draft, 28 November 2026. Conditional source interpretation.** The theorem concerns the least-positive-integer rule literally described in OEIS A102827 and implemented by R. J. Mathar. A related published base-four data table conflicts with that rule; no resolution of an alternative monotonic rule or verified first-resolution claim is made.

## Abstract

Fix an integer base $b\ge2$ and start with $a_b(0)=1$. At step $n\ge1$ choose the least positive integer $x$ for which the preceding terms contain exactly $\lfloor x/b\rfloor$ copies of the digit $x\bmod b$. A conjecture in Hugo van der Sanden's 2005 OEIS entry A102827 predicts avoidance of multiples of the base. We show that for $b\ge3$ the first such multiple occurs at an index $\tau_b\le b^2(b-1)+2$, and its value is either $b$ or $2b$. For $b=2$, $\tau_2=4$ and $a_2(4)=2$. In base ten exact enumeration gives $a_{10}(332)=20$, the first multiple. This disproves the literal rule, with an explicit universal polynomial bound. The historical scope is qualified because A102830's published base-four data omit the first multiple predicted by its written rule.

## 1. Source and definition

OEIS A102827 was entered by Hugo van der Sanden on February 26, 2005. Its comment conjectures that the sequence in various bases contains no term divisible by the base. The exact date of the comment has not been recovered. Although the prose says least integer, the example and the published Maple routine of Richard J. Mathar (March 30, 2014) explicitly use positive integers (the candidate search begins at 1). We adopt that interpretation, with ordinary base representations without leading zeros. If zero itself were admitted, it would be an immediate counterexample at step 1. There is no monotonicity restriction in the stated positive-integer rule or in the Maple routine. The sequence is inspired by Eric Angelini's “True so far” discussion (A102357).

## 2. Counter dynamics

Let $c_d(n)$ be the count of digit $d$ in $a_b(0),\ldots,a_b(n-1)$. Every candidate has the form $bq+d$ with $0\le d<b$. The defining equality is $q=c_d(n)$. Hence the next term is uniquely determined by
$$a_b(n)=\min_{0\le d<b,\; bc_d(n)+d>0}(bc_d(n)+d).$$
The set is nonempty since every $d>0$ provides a positive candidate. Before any zero digit has appeared, $c_0(n)=0$, so the zero candidate is excluded. In this phase put
$$t_n=\min_{1\le d<b} c_d(n).$$
The selected term is $bt_n+d_n$ for a nonzero digit $d_n$ with $c_{d_n}(n)=t_n$; a candidate with a larger count is strictly larger. Every counter is nondecreasing. In particular the selected digit, being the last digit of the new term, increases its counter by at least 1.

Fix a positive integer $T$. While no zero digit has appeared and $t_n<T$, each nonzero digit can be selected at most $T$ times, since at each of its selections its count is below $T$ and increases by at least one. Thus there are at most $(b-1)T$ such steps.

## 3. First zero and first multiple

Take $b\ge3$, $T=b^2$. If a term containing zero appears while $t_n<T$, let $j$ be the index of the first such term. It satisfies $j\le(b-1)T$ by the preceding count.

Otherwise the first index $n$ where $t_n\ge T$ must occur by $(b-1)T+1$, provided no zero has appeared. At the preceding index, the selected term is at most $b(T-1)+(b-1)=b^3-1$, so it has at most three digits. The selected counter, which previously equalled $t_{n-1}$, increases by at most three. Hence
$$T\le t_n\le t_{n-1}+3\le b^2+2.$$
Each integer in this interval is written as $100$, $101$, or $102$ in base $b$ (valid because $b\ge3$), so contains a zero. Appending the selected digit gives a zero-containing term at index $n$. Therefore in all cases a first zero-containing term occurs at some $j\le b^2(b-1)+1$.

At that first occurrence, $a_b(j)=bt_j+d_j$, $d_j\ne0$, and $b\le t_j\le b^2+2$: if $t_j=0$ the term is a single nonzero digit, and if $1\le t_j<b$ its two digits are nonzero. The upper bound follows from the cases just proved. The base representation of $t_j$ has at most three digits with a nonzero leading digit. Appending $d_j$ creates no additional zero. Thus $a_b(j)$ contains exactly $s$ zero digits, where $s\in\{1,2\}$.

At the next step the zero counter is $s$, so the zero-ending candidate is $bs\le2b$. All competing nonzero-digit candidates are at least $bt_j+1\ge b^2+1>2b$. Consequently
$$a_b(j+1)=bs\in\{b,2b\}.$$
There were no previous base multiples: none before $j$ contained a zero, and $a_b(j)$ ends in the nonzero digit $d_j$. Hence $\tau_b=j+1\le b^2(b-1)+2$, as claimed.

For $b=2$, direct application of the counter rule gives the first five terms $1,3,7,13,2$, with representations $1,11,111,1101,10$. Thus $\tau_2=4$. QED.

## 4. Decimal certificate and base-four discrepancy

Exact enumeration gives the three decimal terms at indices 330, 331 and 332 as 998, 1002, 20. Immediately before step 331 the counters for digits 0 through 9 are
$$(0,102,100,100,100,100,100,100,100,128).$$
The minimum positive candidate is 1002. Its two zero digits give the new zero-ending candidate 20, which is the next minimum. The verifier checks the entire prefix and independently enumerates positive integers in increasing order at each step for bases 2 through 10; this confirms that index 332 is the first decimal multiple.

The written base-four definition in A102830 agrees with the rule, and its displayed data agree through index 21 (term 66, written $1002$ in base four). However, the literal rule gives 8 at index 22, while the entry lists 70. This indicates a concrete conflict between the data and the definition, not an independently established explanation of how the original data were generated. An increasing-only selection rule is a possible explanation, but it is not analyzed or asserted to be the original intended rule. In particular no claim is made to disprove an increasing-only variant. This qualification is why the package is recorded as conditional-source-interpretation rather than counted as a verified conjecture resolution.

## 5. Attribution and reproducibility

Credit Hugo van der Sanden for A102827 and A102830; Eric Angelini for the related motivating sequence A102357; Richard J. Mathar for the published positive-candidate Maple routine. The exact counter formulation, polynomial bound and counterexample are the proposed contribution. The finite checker uses ordinary integer arithmetic and runs without dependencies. Its results supplement the theorem rather than establish it for infinitely many bases.

Sources: https://oeis.org/A102827 ; https://oeis.org/A102830 ; https://oeis.org/A102357 . No earlier universal bound was found in the bounded identifier/wording searches, but priority and the conjecture-comment date are unconfirmed. See the accompanying source audit and methodology.
