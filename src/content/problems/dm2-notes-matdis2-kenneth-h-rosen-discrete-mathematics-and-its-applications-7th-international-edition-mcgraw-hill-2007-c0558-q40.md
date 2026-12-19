---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q40"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 40
question_label: "Exercise 40"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Show that if $n$ is a positive integer, then
$$\binom{-1/2}{n} = \frac{\binom{2n}{n}}{(-4)^n}.$$

b) Use the extended binomial theorem and part (a) to show that the coefficient of $x^n$ in the expansion of $(1 - 4x)^{-1/2}$ is $\binom{2n}{n}$ for all nonnegative integers $n$.

## Hint

Expand the extended binomial coefficient $\binom{-1/2}{n}$ as a product of $n$ factors and rewrite the odd product $1\cdot 3\cdots(2n-1)$ using $(2n)! = 2^n n!\,(2n-1)!!$.

## Solution

a) By the definition of the extended binomial coefficient,
$$\binom{-1/2}{n} = \frac{\left(-\frac12\right)\left(-\frac32\right)\cdots\left(-\frac{2n-1}{2}\right)}{n!} = \frac{(-1)^n\,1\cdot 3\cdots(2n - 1)}{2^n\,n!}.$$
Now $(2n)! = (2\cdot 4\cdots 2n)(1\cdot 3\cdots(2n-1)) = 2^n n!\,(1\cdot 3\cdots(2n-1))$, so
$$1\cdot 3\cdots(2n-1) = \frac{(2n)!}{2^n n!}.$$
Substituting,
$$\binom{-1/2}{n} = \frac{(-1)^n (2n)!}{2^n n!\cdot 2^n n!} = \frac{(-1)^n}{4^n}\binom{2n}{n} = \frac{\binom{2n}{n}}{(-4)^n}.$$

b) By the extended binomial theorem, $(1 - 4x)^{-1/2} = \sum_{n \ge 0}\binom{-1/2}{n}(-4x)^n$. Using part (a),
$$\binom{-1/2}{n}(-4)^n = \frac{\binom{2n}{n}}{(-4)^n}(-4)^n = \binom{2n}{n},$$
so $(1 - 4x)^{-1/2} = \sum_{n \ge 0}\binom{2n}{n}x^n$. The coefficient of $x^n$ is $\binom{2n}{n}$.
