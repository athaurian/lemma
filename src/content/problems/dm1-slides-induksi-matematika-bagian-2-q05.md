---
id: "dm1-slides-induksi-matematika-bagian-2-q05"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Induksi Matematika (Bagian 2)"
paper_slug: "dm1-slides-induksi-matematika-bagian-2"
question_number: 5
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-induksi-matematika-bagian-2-q05.py"
source_files:
  - "md_01/slides/induksi_matematika_bagian_2.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No rubric or answer key exists for the Latihan exercises. The guessed formula and the induction step are checked symbolically in pipeline/verify/dm1-slides-induksi-matematika-bagian-2-q05.py."
  - "Academic year and term are not printed on the slides."
---

## Problem

Temukan formula untuk $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \cdots + \frac{1}{2^n}$ dengan mencobanya pada beberapa $n$ bernilai kecil. Buktikan formula yang kamu temukan dengan induksi matematika

## Hint

Compute the sum for $n = 1, 2, 3$ and look at how far each value is from $1$. Prove the resulting guess by induction, adding the single term $\frac{1}{2^{k+1}}$ in the inductive step.

## Solution

**Guessing the formula.** For $n = 1, 2, 3$ the sums are $\frac{1}{2}$, $\frac{3}{4}$ and $\frac{7}{8}$. These values are $1 - \frac{1}{2}$, $1 - \frac{1}{4}$ and $1 - \frac{1}{8}$, so the guess is
$$\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \cdots + \frac{1}{2^n} = 1 - \frac{1}{2^n}.$$

**Proof.** Let $P(n)$ be that statement for a positive integer $n$. Prove $P(n)$ for all $n \ge 1$ by induction on $n$.

Base case ($n = 1$). The left side is $\frac{1}{2}$ and the right side is $1 - \frac{1}{2} = \frac{1}{2}$, so $P(1)$ holds.

Inductive step. Assume $P(k)$ holds for an integer $k \ge 1$, that is,
$$\frac{1}{2} + \frac{1}{4} + \cdots + \frac{1}{2^k} = 1 - \frac{1}{2^k}.$$
Adding the next term $\frac{1}{2^{k+1}}$,
$$\frac{1}{2} + \frac{1}{4} + \cdots + \frac{1}{2^k} + \frac{1}{2^{k+1}} = 1 - \frac{1}{2^k} + \frac{1}{2^{k+1}} = 1 - \frac{2}{2^{k+1}} + \frac{1}{2^{k+1}} = 1 - \frac{1}{2^{k+1}},$$
which is exactly the statement $P(k+1)$.

**Conclusion.** By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$.
