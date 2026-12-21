---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
---

## Problem

27. (Calculus required) Let $V$ be the vector space of real-valued functions with continuous derivatives of all orders on the interval $(-\infty, \infty)$, and let $W = F(-\infty, \infty)$ be the vector space of real-valued functions defined on $(-\infty, \infty)$.

(a) Find a linear transformation $T : V \to W$ whose kernel is $P_3$.

(b) Find a linear transformation $T : V \to W$ whose kernel is $P_n$.

## Hint

A function is a polynomial of degree at most $k$ exactly when its $(k+1)$-st derivative is zero.

## Solution

(a) Take $T(f) = f^{(4)}$, the fourth derivative. Differentiation is linear and a fourth derivative of a $C^\infty$ function is again a function on $(-\infty, \infty)$, so $T : V \to W$ is linear. Moreover $f^{(4)} = 0$ exactly when $f$ is a polynomial of degree at most $3$, that is, $\ker(T) = P_3$.

(b) More generally, take $T(f) = f^{(n+1)}$, the $(n+1)$-st derivative. It is linear, and $f^{(n+1)} = 0$ exactly when $f$ is a polynomial of degree at most $n$, so $\ker(T) = P_n$.
