---
id: "dm1-slides-induksi-matematika-bagian-2-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Induksi Matematika (Bagian 2)"
paper_slug: "dm1-slides-induksi-matematika-bagian-2"
question_number: 4
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-induksi-matematika-bagian-2-q04.py"
source_files:
  - "md_01/slides/induksi_matematika_bagian_2.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No rubric or answer key exists for the Latihan exercises. The induction proof is checked symbolically in pipeline/verify/dm1-slides-induksi-matematika-bagian-2-q04.py."
  - "Academic year and term are not printed on the slides."
---

## Problem

Buktikan menggunakan induksi matematika bahwa pernyataan $1^3 + 2^3 + 3^3 + \cdots + n^3 = \left(\frac{n(n+1)}{2}\right)^2$ berlaku untuk semua bilangan bulat positif $n$.

## Hint

The right side is the square of $1 + 2 + \cdots + n$. In the inductive step expand $\left(\frac{k(k+1)}{2}\right)^2 + (k+1)^3$ and factor out $(k+1)^2$.

## Solution

Let $P(n)$ be the statement $1^3 + 2^3 + 3^3 + \cdots + n^3 = \left(\frac{n(n+1)}{2}\right)^2$ for a positive integer $n$. Prove $P(n)$ for all $n \ge 1$ by induction on $n$.

**Base case ($n = 1$).** The left side is $1^3 = 1$ and the right side is $\left(\frac{1 \cdot 2}{2}\right)^2 = 1$, so $P(1)$ holds.

**Inductive step.** Assume $P(k)$ holds for an integer $k \ge 1$, that is,
$$1^3 + 2^3 + 3^3 + \cdots + k^3 = \left(\frac{k(k+1)}{2}\right)^2.$$
Adding the next cube $(k+1)^3$,
$$1^3 + \cdots + k^3 + (k+1)^3 = \frac{k^2(k+1)^2}{4} + (k+1)^3 = (k+1)^2\left(\frac{k^2}{4} + (k+1)\right).$$
Since $\frac{k^2}{4} + (k+1) = \frac{k^2 + 4k + 4}{4} = \frac{(k+2)^2}{4}$,
$$1^3 + \cdots + k^3 + (k+1)^3 = \frac{(k+1)^2(k+2)^2}{4} = \left(\frac{(k+1)(k+2)}{2}\right)^2,$$
which is exactly the statement $P(k+1)$.

**Conclusion.** By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$.
