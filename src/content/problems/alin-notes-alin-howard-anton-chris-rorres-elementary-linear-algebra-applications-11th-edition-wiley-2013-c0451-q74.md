---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q74"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

8. $T : F(-\infty, \infty) \to F(-\infty, \infty)$, where
(a) $T(f(x)) = 1 + f(x)$
(b) $T(f(x)) = f(x + 1)$

## Hint

In (a) look at the image of the zero function. In (b) the map only shifts the argument.

## Solution

(a) Not linear: $T(0) = 1 \ne 0$, where $0$ is the zero function. Also $T(2f) = 1 + 2f \ne 2 + 2f = 2T(f)$.

(b) Linear: $T(f + g)(x) = (f+g)(x+1) = f(x+1) + g(x+1) = T(f)(x) + T(g)(x)$ and $T(cf)(x) = cf(x+1) = cT(f)(x)$. The kernel is $\{0\}$: if $f(x+1) = 0$ for every $x$, then replacing $x$ by $x - 1$ gives $f(x) = 0$ for every $x$. The range is all of $F(-\infty, \infty)$, since every function $g$ is $T(f)$ with $f(x) = g(x-1)$.
