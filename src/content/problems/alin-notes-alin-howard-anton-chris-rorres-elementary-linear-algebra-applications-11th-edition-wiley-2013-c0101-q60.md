---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 116)"
rubric_files: []
has_diagram: false
---

## Problem

Let $J_n$ be the $n \times n$ matrix each of whose entries is 1. Show that if $n > 1$, then

$$(I - J_n)^{-1} = I - \frac{1}{n - 1}J_n.$$

## Hint

Compute $J_n^2$ first: each entry of $J_n^2$ is a sum of $n$ ones. Then multiply $I - J_n$ by the proposed inverse.

## Solution

Each entry of $J_n^2$ is $1 + 1 + \cdots + 1$ with $n$ terms, so $J_n^2 = nJ_n$. Then

$$\begin{aligned} (I - J_n)\left(I - \frac{1}{n - 1}J_n\right) &= I - \frac{1}{n - 1}J_n - J_n + \frac{1}{n - 1}J_n^2 \\ &= I - \frac{1}{n - 1}J_n - J_n + \frac{n}{n - 1}J_n \\ &= I + \left(\frac{n - 1 - n}{n - 1}\right)J_n \\ &= I. \end{aligned}$$

The factors commute (both are polynomials in $J_n$), so also $\left(I - \frac{1}{n - 1}J_n\right)(I - J_n) = I$. Since $n > 1$ means $n - 1 \ne 0$, the proposed matrix is defined, and it is the inverse of $I - J_n$.
