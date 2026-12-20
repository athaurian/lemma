---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q184"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 184
question_label: "12.9 Exercise 30"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

30. Let $w=x_1x_2\cdots x_n$.

(a) Maximize $w$ subject to $x_1+x_2+\cdots+x_n=1$ and all $x_i>0$.

(b) Use part (a) to deduce the famous **Geometric Mean-Arithmetic Mean Inequality** for positive numbers $a_1,a_2,\ldots,a_n$; that is,
$$\sqrt[n]{a_1a_2\cdots a_n}\le\frac{a_1+a_2+\cdots+a_n}{n}.$$

## Hint

In (a) apply Lagrange multipliers to $\ln w=\sum\ln x_i$, which turns the product into a sum. In (b) choose $x_i=\frac{a_i}{a_1+\cdots+a_n}$.

## Solution

(a) Maximize $\ln w=\sum_{i=1}^{n}\ln x_i$ subject to $\sum x_i=1$. This is legitimate because $\ln$ is increasing, so $w$ and $\ln w$ have the same maximizers. Lagrange's equations are
$$\frac{1}{x_i}=\lambda\qquad (i=1,\ldots,n),$$
so all $x_i$ are equal, and the constraint gives $x_i=\frac1n$. The maximum is
$$w=\left(\frac1n\right)^{n}.$$

(b) Let $a_i>0$ and put $s=a_1+\cdots+a_n$ and $x_i=\frac{a_i}{s}$. Then $x_i>0$ and $\sum x_i=1$, so by part (a)
$$x_1x_2\cdots x_n\le\frac{1}{n^{n}}.$$
That is,
$$\frac{a_1a_2\cdots a_n}{s^{n}}\le\frac{1}{n^{n}}\ \Longrightarrow\ a_1a_2\cdots a_n\le\left(\frac{s}{n}\right)^{n}.$$
Taking $n$-th roots gives
$$\sqrt[n]{a_1a_2\cdots a_n}\le\frac{a_1+a_2+\cdots+a_n}{n},$$
with equality exactly when $a_1=\cdots=a_n$.
