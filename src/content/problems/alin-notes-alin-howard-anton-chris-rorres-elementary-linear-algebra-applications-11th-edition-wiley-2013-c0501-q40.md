---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 503 / book p. 489)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let $p(x)$ and $q(x)$ be continuous functions, and let $V$ be the subspace of $C(-\infty, \infty)$ consisting of all twice differentiable functions. Define $L : V \to V$ by
$$L(y(x)) = y''(x) + p(x)y'(x) + q(x)y(x).$$

(a) Show that $L$ is a linear transformation.

(b) Consider the special case where $p(x) = 0$ and $q(x) = 1$. Show that the function
$$\varphi(x) = c_1 \sin x + c_2 \cos x$$
is in the kernel of $L$ for all real values of $c_1$ and $c_2$.

## Hint

The derivative is linear, and scalar functions multiply pointwise. In (b) compute $\varphi'' + \varphi$.

## Solution

(a) For $y_1, y_2 \in V$ and a scalar $k$, using the linearity of differentiation and of multiplication by the fixed functions $p, q$,
$$L(y_1 + y_2) = (y_1 + y_2)'' + p(y_1 + y_2)' + q(y_1 + y_2) = L(y_1) + L(y_2),$$
$$L(ky_1) = (ky_1)'' + p(ky_1)' + q(ky_1) = kL(y_1).$$
So $L$ is linear.

(b) With $p = 0$ and $q = 1$, $L(\varphi) = \varphi'' + \varphi$. Now $\varphi'(x) = c_1\cos x - c_2\sin x$ and $\varphi''(x) = -c_1\sin x - c_2\cos x = -\varphi(x)$. Hence
$$L(\varphi) = -\varphi + \varphi = 0,$$
so $\varphi \in \ker L$ for all real $c_1, c_2$.
