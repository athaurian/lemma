---
id: "dm1-notes-mcs-mit-c0613-q39"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 39
question_label: "14.39"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 660)"
has_diagram: false
---

## Problem

(a) Show that

$$(an)^{b/n} \sim 1.$$

where $a, b$ are positive constants and $\sim$ denotes asymptotic equality. Hint: $an = a\,2^{\log_2 n}$.

(b) Show that

$$\sqrt[n]{n!} = \Theta(n).$$

## Hint

For (a) take logarithms: $\dfrac{b}{n}(\ln a + \ln n) \to 0$. For (b) apply Stirling's formula and take $n$th roots.

## Solution

(a) Taking logarithms,

$$\ln\left((an)^{b/n}\right) = \frac{b}{n}\left(\ln a + \ln n\right) \to 0,$$

because $\ln n/n \to 0$. Since the exponential is continuous, $(an)^{b/n} \to e^0 = \boxed{1}$. Alternatively, from $an = a\,2^{\log_2 n}$,

$$(an)^{b/n} = a^{b/n}\,2^{(b\log_2 n)/n} = a^{b/n}\,n^{b/n},$$

and both factors tend to 1.

(b) Stirling's formula gives $n! \sim \sqrt{2\pi n}\,(n/e)^n$, so

$$\sqrt[n]{n!} \sim (2\pi n)^{1/(2n)}\,\frac{n}{e}.$$

Since $(2\pi n)^{1/(2n)} = e^{\ln(2\pi n)/(2n)} \to 1$, we get $\sqrt[n]{n!} \sim \dfrac{n}{e}$, which is $\boxed{\Theta(n)}$.

An elementary lower bound gives the same class without Stirling: for $n \ge 2$,

$$\ln\sqrt[n]{n!} = \frac1n\sum_{k=1}^n \ln k = \frac1n\left(\ln n + \sum_{k=1}^{n-1}\ln k\right) \ge \frac{\ln n}{n} + \frac{1}{n}\int_1^{n}\ln x\,dx \to 1,
$$

and more directly $\ln n! = n\ln n - n + O(\ln n)$, hence $\frac1n\ln n! = \ln n - 1 + O(\ln n/n)$ and $\sqrt[n]{n!} = \Theta(n)$.
