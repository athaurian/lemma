---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q253"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ is an $n \times n$ matrix, then

$$\det[\text{adj}(A)] = [\det(A)]^{n-1}$$

## Hint

Take determinants of both sides of $A\,\text{adj}(A) = \det(A)I$, and treat the singular case separately.

## Solution

Recall the fundamental identity

$$A\,\text{adj}(A) = \det(A)I_n.$$

For $n = 1$ we have $A = [a]$ and $\text{adj}(A) = [1]$, so $\det[\text{adj}(A)] = 1 = [\det(A)]^0$.

Now suppose $n \ge 2$. First consider the case $\det(A) \neq 0$. Taking determinants of both sides of the identity,

$$\det(A)\det[\text{adj}(A)] = \det(\det(A)I_n) = [\det(A)]^n,$$

and dividing by $\det(A) \neq 0$ gives

$$\det[\text{adj}(A)] = [\det(A)]^{n-1}.$$

Remaining case, $\det(A) = 0$. Then $A\,\text{adj}(A) = 0$, so every column of $\text{adj}(A)$ lies in the null space of $A$.

- If $\text{rank}(A) \le n - 2$, then every $(n-1) \times (n-1)$ minor of $A$ is zero, so $\text{adj}(A) = 0$.
- If $\text{rank}(A) = n - 1$, the null space of $A$ has dimension $1$, so all columns of $\text{adj}(A)$ are multiples of one vector and $\text{rank}(\text{adj}(A)) \le 1$. Since $n \ge 2$, $\det[\text{adj}(A)] = 0$.

In both subcases $[\det(A)]^{n-1} = 0$, so the identity holds for every $n \times n$ matrix.
