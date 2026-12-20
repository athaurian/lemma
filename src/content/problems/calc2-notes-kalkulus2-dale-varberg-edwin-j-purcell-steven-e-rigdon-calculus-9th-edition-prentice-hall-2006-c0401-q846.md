---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q846"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 46
question_label: "8.2 Exercise 46"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

46. Let $c_1, c_2, \ldots, c_n$ be positive constants with $\sum_{i=1}^{n} c_i = 1$, and let $x_1, x_2, \ldots, x_n$ be positive numbers. Take natural logarithms and then use l'Hôpital's Rule to show that
$$\lim_{t \to 0} \left(\sum_{i=1}^{n} c_i x_i^t\right)^{1/t} = x_1^{c_1} x_2^{c_2} \cdots x_n^{c_n} = \prod_{i=1}^{n} x_i^{c_i}$$
Here $\prod$ means product: that is, $\prod_{i=1}^{n} a_i$ means $a_1 \cdot a_2 \cdot \ldots \cdot a_n$.

## Hint

Let $L(t) = \ln\left(\sum c_i x_i^t\right)$ and compute $\lim_{t \to 0} \frac{L(t)}{t} = L'(0)$, noting $L(0) = 0$.

## Solution

Define
$$L(t) = \ln\left(\sum_{i=1}^{n} c_i x_i^t\right)$$
Since $\sum c_i = 1$, we have $L(0) = \ln 1 = 0$, and
$$\ln\left[\left(\sum_{i=1}^{n} c_i x_i^t\right)^{1/t}\right] = \frac{L(t)}{t} = \frac{L(t) - L(0)}{t - 0}$$
Therefore, by the definition of the derivative,
$$\lim_{t \to 0} \frac{L(t)}{t} = L'(0)$$
Differentiate $L$:
$$L'(t) = \frac{\sum_{i=1}^{n} c_i x_i^t \ln x_i}{\sum_{i=1}^{n} c_i x_i^t}$$
At $t = 0$: $x_i^0 = 1$, so
$$L'(0) = \frac{\sum_{i=1}^{n} c_i \ln x_i}{\sum_{i=1}^{n} c_i} = \sum_{i=1}^{n} c_i \ln x_i$$
Hence
$$\lim_{t \to 0} \left(\sum_{i=1}^{n} c_i x_i^t\right)^{1/t} = \exp\left(\sum_{i=1}^{n} c_i \ln x_i\right) = \prod_{i=1}^{n} x_i^{c_i}$$
by the laws of exponents and logarithms.

$$\boxed{\prod_{i=1}^{n} x_i^{c_i}}$$
