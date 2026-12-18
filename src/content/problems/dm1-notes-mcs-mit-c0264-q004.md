---
id: "dm1-notes-mcs-mit-c0264-q004"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 4
question_label: "7.4"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 267-268 / book pp. 259-260)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The Elementary 18.01 Functions (F18's) are the set of functions of one real variable defined recursively as follows:

Base cases:

- The identity function $\mathrm{id}(x) := x$ is an F18,
- any constant function is an F18,
- the sine function is an F18,

Constructor cases: If $f, g$ are F18's, then so are

1. $f + g$, $fg$, $2^g$,
2. the inverse function $f^{-1}$,
3. the composition $f \circ g$.

(a) Prove that the function $1/x$ is an F18.
Warning: Don't confuse $1/x = x^{-1}$ with the inverse $\mathrm{id}^{-1}$ of the identity function $\mathrm{id}(x)$. The inverse $\mathrm{id}^{-1}$ is equal to $\mathrm{id}$.

(b) Prove by Structural Induction on this definition that the Elementary 18.01 Functions are closed under taking derivatives. That is, show that if $f(x)$ is an F18, then so is $f' := df/dx$. (Just work out 2 or 3 of the most interesting constructor cases; you may skip the less interesting ones.)

## Hint

(a) Build $1/x$ as $2^{-\log_2 x}$, where $\log_2$ is the inverse of $2^x$. (b) Check the base cases, then push the derivative through each constructor. The inverse-function case uses part (a), since $(f^{-1})' = 1/(f' \circ f^{-1})$.

## Solution

(a) The constant function $2$ and the identity $x$ are F18's, so $2^x$ is an F18 (constructor $2^g$ with $g(x) = x$). Its inverse function $\log_2 x$ is an F18. The constant function $-1$ is an F18, so $-1 \cdot \log_2 x = -\log_2 x$ is an F18 (product). Applying $2^g$ with $g(x) = -\log_2 x$ gives
$$2^{-\log_2 x} = \frac{1}{x},$$
so $1/x$ is an F18 (on the domain $x > 0$; the same construction with $-x$ handles $x < 0$).

(b) We prove by structural induction that $f \in \mathrm{F18}$ implies $f' \in \mathrm{F18}$.

Base cases:
- $\mathrm{id}'(x) = 1$ is a constant function.
- If $c$ is constant, $c' = 0$ is a constant function.
- $\sin' = \cos$, and $\cos x = \sin(x + \pi/2)$. Since $x + \pi/2$ is a sum of F18's, $\cos = \sin \circ (x + \pi/2)$ is an F18.

Constructor cases (selecting the most interesting ones):
- Products: $(fg)' = f'g + fg'$. By induction hypothesis $f', g'$ are F18's, and F18's are closed under products and sums, so $(fg)'$ is an F18.
- Powers of 2: $(2^g)' = 2^g \cdot (\ln 2) \cdot g'$. Here $2^g$ is an F18, $\ln 2$ is a constant function, and $g'$ is an F18 by induction hypothesis; closure under products gives an F18.
- Inverses: $(f^{-1})' = 1/(f' \circ f^{-1})$. By induction hypothesis $f'$ is an F18, $f^{-1}$ is an F18, so $f' \circ f^{-1}$ is an F18 by composition. Part (a) says $1/x$ is an F18, and composing it with $f' \circ f^{-1}$ gives $1/(f' \circ f^{-1})$.
- Composition: $(f \circ g)' = (f' \circ g) \cdot g'$. By induction hypothesis $f'$ and $g'$ are F18's, and F18's are closed under composition and products, so $(f \circ g)'$ is an F18.

By structural induction, every F18 has an F18 derivative.
