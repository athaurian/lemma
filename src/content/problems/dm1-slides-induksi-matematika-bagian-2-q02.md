---
id: dm1-slides-induksi-matematika-bagian-2-q02
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 1 - Induksi Matematika (Bagian 2)
paper_slug: dm1-slides-induksi-matematika-bagian-2
question_number: 2
question_label: Soal 2
points: null
language: id
topics:
- mathematical-induction
difficulty: 2
question_format: open
verification: rubric-verified
verification_script: null
source_files:
- md_01/slides/induksi_matematika_bagian_2.pdf (p. 8-11)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The slide deck prints an official worked solution for this example (pages 9-11), so the entry is tagged rubric-verified. No separate rubric document and no point weights exist.
- Academic year and term are not printed on the slides.
duplicate_of: null
also_appeared_in:
- dm1-slides-induksi-matematika-bagian-2-q01
- dm1-slides-induksi-matematika-bagian-1-q01
---

## Problem

Buktikan bahwa $1 + 3 + 5 + \cdots + (2n - 1) = n^2$ berlaku untuk semua $n$ bilangan bulat positif

## Hint

The sum runs over the first $n$ odd numbers, whose general term is $2n-1$. The base case is $1 = 1^2$, and the inductive step adds $2(k+1)-1 = 2k+1$ to the assumed sum $k^2$.

## Solution

Let $P(n)$ be the statement $1 + 3 + 5 + \cdots + (2n - 1) = n^2$ for a positive integer $n$. Prove $P(n)$ for all $n \ge 1$ by induction on $n$.

**Base case ($n = 1$).** The left side is $1$ and the right side is $1^2 = 1$, so $P(1)$ holds.

**Inductive step.** Assume $P(k)$ holds for some integer $k \ge 1$, that is,
$$1 + 3 + 5 + \cdots + (2k - 1) = k^2.$$
The next odd number after $2k-1$ is $2(k+1)-1 = 2k+1$, so
$$1 + 3 + 5 + \cdots + (2k - 1) + (2k + 1) = k^2 + (2k + 1) = (k+1)^2,$$
which is exactly the statement $P(k+1)$.

**Conclusion.** By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$.

## Rubric Notes

No rubric document or point weights exist. The slide deck prints the official worked solution on pages 9-11 in Indonesian. For the basis step it shows $P(1)$, that is $1 = 1^2$, marked "TERBUKTI $P(1)$ benar". For the inductive step it assumes $1 + 3 + 5 + \cdots + (2k-1) = k^2$ and derives $k^2 + (2k+2-1) = k^2 + 2k + 1 = (k+1)^2$, marked "TERBUKTI $P(k) \to P(k+1)$ berlaku". The conclusion states that $P(n)$ holds for every positive integer $n$.
