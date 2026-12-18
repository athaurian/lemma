---
id: dm1-slides-strong-induction-bagian-2-q01
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 1 - Strong Induction (Bagian 2)
paper_slug: dm1-slides-strong-induction-bagian-2
question_number: 1
question_label: Soal 2
points: null
language: id
topics:
- strong-induction
difficulty: 2
question_format: open
verification: rubric-verified
verification_script: null
source_files:
- md_01/slides/strong_induction_bagian_2_upd_301120_0809.pdf (pp. 2-6)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The deck prints a complete worked solution for this example (pp. 4-6), which makes the entry rubric-verified. No separate rubric document and no point weights exist.
- The slides print no academic year or term, so both are Unknown.
- The same money example also appears on p. 12 of strong_induction_bagian_1.pdf.
duplicate_of: null
also_appeared_in:
- dm1-slides-strong-induction-bagian-1-q02
---

## Problem

Buktikan bahwa setiap uang sebesar Rp 10.000,- ; Rp 11.000,- ; Rp 12.000,- atau yang lebih besar (dalam kelipatan Rp 1000,-) dapat dibuat dengan menggunakan uang pecahan Rp 2000-an dan Rp 5000-an saja.

## Hint

Work in thousands of rupiah and let $P(n)$ be the statement that $n$ thousand rupiah can be paid with Rp 2000 and Rp 5000 notes, that is, $n = 2a + 5b$ with integers $a, b \ge 0$. Strong induction with base cases 10 and 11 works: in the step for $k+1$ with $k \ge 11$, the hypothesis applies to $k-1 \ge 10$, and adding one Rp 2000 note finishes the payment.

## Solution

Measure money in thousands of rupiah. Let $P(n)$ be the statement that $n$ thousand rupiah can be paid using only Rp 2000 and Rp 5000 notes, that is, there exist integers $a, b \ge 0$ with

$$n = 2a + 5b.$$

We prove $P(n)$ for every $n \ge 10$ by strong induction.

**Base cases.** Both initial amounts are payable:
$$P(10): 10 = 2 \cdot 5 \quad \text{(two Rp 5000 notes)}, \qquad P(11): 11 = 1 \cdot 5 + 3 \cdot 2 \quad \text{(one Rp 5000 and three Rp 2000 notes)}.$$

**Inductive step.** Let $k \ge 11$ and assume $P(j)$ is true for every $j$ with $10 \le j \le k$. We prove $P(k+1)$. Since $10 \le k-1 \le k$, the induction hypothesis yields $P(k-1)$, which means $k - 1 = 2a + 5b$ for integers $a, b \ge 0$. Adding 2 to both sides,

$$k + 1 = 2a + 5b + 2 = 2(a+1) + 5b,$$

which pays $k+1$ with $a+1$ Rp 2000 notes and $b$ Rp 5000 notes, that is, $P(k+1)$ is true.

**Conclusion.** By strong induction $P(n)$ is true for every $n \ge 10$: every amount of Rp 10.000 or more, in multiples of Rp 1000, can be paid with Rp 2000 and Rp 5000 notes. $\blacksquare$
