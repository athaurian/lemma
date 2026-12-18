---
id: "dm1-slides-strong-induction-bagian-2-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Strong Induction (Bagian 2)"
paper_slug: "dm1-slides-strong-induction-bagian-2"
question_number: 4
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "strong-induction"
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-strong-induction-bagian-2-q04.py"
source_files:
  - "md_01/slides/strong_induction_bagian_2_upd_301120_0809.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No rubric or answer key exists for the Latihan exercises. The representable set, the Frobenius number 29, and both induction arguments are checked in pipeline/verify/dm1-slides-strong-induction-bagian-2-q04.py."
  - "The slides print no academic year or term, so both are Unknown."
---

## Problem

Tentukan perangko dengan besar berapa saja yang dapat dibentuk hanya dengan menggunakan perangko 4 rupiah atau 11 rupiah. Buktikan jawabanmu menggunakan (a) Induksi Matematika biasa dan (b) Strong Induction

## Hint

Let $S = \{4a + 11b \mid a, b \ge 0\}$. Since $\gcd(4, 11) = 1$, the largest amount outside $S$ is the Frobenius number $4 \cdot 11 - 4 - 11 = 29$, so every amount from 30 upward is formable and it remains to check the smaller amounts by hand. For the proofs, verify the four consecutive base cases 30 through 33 and then add 4-rupiah stamps.

## Solution

Write $S = \{4a + 11b \mid a, b \ge 0\}$ for the set of amounts that can be formed. The answer is

$$S = \boxed{\{0, 4, 8, 11, 12, 15, 16, 19, 20, 22, 23, 24, 26, 27, 28\} \cup \{n \in \mathbb{Z} \mid n \ge 30\}}.$$

Below 30 the only formable amounts are those listed, and 29 is the largest amount that cannot be formed. The Frobenius number $4 \cdot 11 - 4 - 11 = 29$ explains this bound. To see the small values, check $b = 0, 1, 2$. For $b = 0$ the amounts are $0, 4, 8, \ldots, 28$, for $b = 1$ they are $11, 15, 19, 23, 27$, and for $b = 2$ they are $22, 26$. For 29, the candidates $29 - 11b$ with $b = 0, 1, 2$ are $29, 18, 7$, none of which is divisible by 4.

Both proofs below establish the main claim, that every $n \ge 30$ lies in $S$.

**(a) Ordinary induction.** Claim: for every $t \ge 0$, the four numbers $30 + 4t$, $31 + 4t$, $32 + 4t$, $33 + 4t$ all lie in $S$.

*Base ($t = 0$).* $30 = 2 \cdot 11 + 2 \cdot 4$, $31 = 11 + 5 \cdot 4$, $32 = 8 \cdot 4$, $33 = 3 \cdot 11$.

*Step.* Assume the four numbers for $t$ lie in $S$. Add one 4-rupiah stamp to each representation and the four numbers for $t+1$ lie in $S$ as well. By ordinary induction on $t$, every $n \ge 30$ lies in $S$.

**(b) Strong induction.** Let $P(n)$ be the statement $n \in S$. Claim: $P(n)$ is true for every $n \ge 30$.

*Base cases.* $P(30)$, $P(31)$, $P(32)$, $P(33)$ are true by the representations above.

*Inductive step.* Let $k \ge 33$ and assume $P(j)$ for every $j$ with $30 \le j \le k$. For $n = k + 1 \ge 34$ we have $n - 4 \ge 30$, so $P(n-4)$ is true by the hypothesis, and adding one 4-rupiah stamp to a representation of $n-4$ represents $n$, which proves $P(n)$.

By strong induction $P(n)$ is true for every $n \ge 30$, which together with the explicit list below 30 determines $S$. $\blacksquare$
