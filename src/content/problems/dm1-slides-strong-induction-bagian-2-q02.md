---
id: "dm1-slides-strong-induction-bagian-2-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Strong Induction (Bagian 2)"
paper_slug: "dm1-slides-strong-induction-bagian-2"
question_number: 2
question_label: "Soal 3"
points: null
language: "id"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "md_01/slides/strong_induction_bagian_2_upd_301120_0809.pdf (pp. 7-11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints a complete worked solution for this example (pp. 9-11), which makes the entry rubric-verified. No separate rubric document and no point weights exist."
  - "The slides print no academic year or term, so both are Unknown."
  - "The same problem is solved again by ordinary induction on pp. 12-17 of the same deck (q03)."
---

## Problem

Buktikan bahwa setiap perangko sebesar 12 rupiah atau lebih dapat dibuat dengan menggunakan perangko 4 rupiah dan 5 rupiah

## Hint

Let $P(n)$ be the statement that $n$ rupiah of postage can be made from 4-rupiah and 5-rupiah stamps, that is, $n = 4a + 5b$ with $a, b \ge 0$. Check four consecutive base cases 12, 13, 14, 15, then in the strong step for $k+1$ with $k \ge 15$ apply the hypothesis to $k-3 \ge 12$ and add one 4-rupiah stamp.

## Solution

Let $P(n)$ be the statement that $n$ rupiah of postage can be made using only 4-rupiah and 5-rupiah stamps, that is, $n = 4a + 5b$ for integers $a, b \ge 0$. We prove $P(n)$ for every $n \ge 12$ by strong induction.

**Base cases.** Four consecutive values are covered:
$$P(12): 12 = 3 \cdot 4, \qquad P(13): 13 = 2 \cdot 4 + 1 \cdot 5,$$
$$P(14): 14 = 1 \cdot 4 + 2 \cdot 5, \qquad P(15): 15 = 3 \cdot 5.$$

**Inductive step.** Let $k \ge 15$ and assume the induction hypothesis
$$P(12) \land P(13) \land \cdots \land P(k),$$
that is, $P(j)$ is true for every $j$ with $12 \le j \le k$. We prove $P(k+1)$. Since $12 \le k-3 \le k$, the hypothesis yields $P(k-3)$, which means $k - 3 = 4a + 5b$ for integers $a, b \ge 0$. Adding 4 to both sides,
$$k + 1 = (k-3) + 4 = 4(a+1) + 5b,$$
which makes $k+1$ rupiah from $a+1$ 4-rupiah stamps and $b$ 5-rupiah stamps, so $P(k+1)$ is true.

**Conclusion.** By strong induction $P(n)$ is true for every $n \ge 12$: every postage amount of 12 rupiah or more can be made from 4-rupiah and 5-rupiah stamps. $\blacksquare$
