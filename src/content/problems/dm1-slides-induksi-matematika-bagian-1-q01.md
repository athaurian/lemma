---
id: dm1-slides-induksi-matematika-bagian-1-q01
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Induksi Matematika (Bagian 1) - Slide Discrete Mathematics 1
paper_slug: dm1-slides-induksi-matematika-bagian-1
question_number: 1
question_label: Contoh Soal
points: null
language: id
topics:
- mathematical-induction
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- md_01/slides/induksi_matematika_bagian_1.pdf (p. 3)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- No rubric or answer key exists for this slide deck. The solution is a self-derived induction proof.
- The deck prints no academic year, term, or point weights, so those fields are Unknown or null.
- Only this Contoh Soal states a task. The infinite-ladder analogy (p. 4-5, 7), the induction principle (p. 6, 8), and the well-ordering validity proof (p. 9-10) are exposition and were not extracted as problems.
duplicate_of: dm1-slides-induksi-matematika-bagian-2-q02
also_appeared_in:
- dm1-slides-induksi-matematika-bagian-2-q02
- dm1-slides-induksi-matematika-bagian-2-q01
---

## Problem

Buktikan bahwa $1 + 2 + 3 + \cdots + n = \dfrac{n(n+1)}{2}$ berlaku untuk semua $n$ bilangan bulat positif.

## Hint

Let $P(n)$ be the claimed identity and prove it by induction on $n$. In the inductive step, add the single new term $k+1$ to the sum assumed for $k$ and simplify.

## Solution

Let $P(n)$ be the statement
$$1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2},$$
for a positive integer $n$. Prove $P(n)$ for all $n \ge 1$ by mathematical induction.

**Base case ($n = 1$).** The left side is $1$, and the right side is $\frac{1 \cdot 2}{2} = 1$. Both sides agree, so $P(1)$ is true.

**Inductive step.** Suppose $P(k)$ is true for an integer $k \ge 1$, that is,
$$1 + 2 + 3 + \cdots + k = \frac{k(k+1)}{2}.$$
Then the sum for $k+1$ is
$$1 + 2 + \cdots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{k(k+1) + 2(k+1)}{2} = \frac{(k+1)(k+2)}{2},$$
which is exactly the statement $P(k+1)$.

By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$. As an independent check, the identity is the standard arithmetic-series formula and also follows by pairing the first and last terms, as in Gauss's argument.
