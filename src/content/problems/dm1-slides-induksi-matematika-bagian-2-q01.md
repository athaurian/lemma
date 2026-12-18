---
id: dm1-slides-induksi-matematika-bagian-2-q01
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 1 - Induksi Matematika (Bagian 2)
paper_slug: dm1-slides-induksi-matematika-bagian-2
question_number: 1
question_label: Soal 1
points: null
language: id
topics:
- mathematical-induction
difficulty: 2
question_format: open
verification: rubric-verified
verification_script: null
source_files:
- md_01/slides/induksi_matematika_bagian_2.pdf (p. 3-6)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The slide deck prints an official worked solution for this example (pages 4-6), so the entry is tagged rubric-verified. No separate rubric document and no point weights exist.
- Academic year and term are not printed on the slides.
duplicate_of: dm1-slides-induksi-matematika-bagian-2-q02
also_appeared_in:
- dm1-slides-induksi-matematika-bagian-2-q02
- dm1-slides-induksi-matematika-bagian-1-q01
---

## Problem

Buktikan bahwa $1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2}$ berlaku untuk semua $n$ bilangan bulat positif

## Hint

State the claim as $P(n)$ and prove it by weak induction: check $P(1)$, then assume $P(k)$ and add the single new term $k+1$ to reach $P(k+1)$.

## Solution

Let $P(n)$ be the statement $1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2}$ for a positive integer $n$. Prove $P(n)$ for all $n \ge 1$ by induction on $n$.

**Base case ($n = 1$).** The left side is $1$ and the right side is $\frac{1(1+1)}{2} = 1$, so $P(1)$ holds.

**Inductive step.** Assume $P(k)$ holds for some integer $k \ge 1$, that is,
$$1 + 2 + 3 + \cdots + k = \frac{k(k+1)}{2}.$$
Adding $k+1$ to both sides,
$$1 + 2 + 3 + \cdots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{k(k+1) + 2(k+1)}{2} = \frac{(k+1)(k+2)}{2},$$
which is exactly the statement $P(k+1)$.

**Conclusion.** By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$.

## Rubric Notes

No rubric document or point weights exist. The slide deck prints the official worked solution on pages 4-6 in Indonesian. For the basis step it shows $P(1)$, that is $1 = \frac{1(1+1)}{2}$ and $1 = 1$, marked "TERBUKTI $P(1)$ benar". For the inductive step it assumes $1 + 2 + \cdots + k = \frac{k(k+1)}{2}$ and derives $\frac{k(k+1)+2(k+1)}{2} = \frac{(k+1)(k+2)}{2}$, marked "TERBUKTI $P(k) \to P(k+1)$ berlaku". The conclusion states that $P(n)$ holds for every positive integer $n$.
