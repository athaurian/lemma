---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q131.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 480 / book p. 466)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let
$$D(f) = f'(x) \quad \text{and} \quad J(f) = \int_0^x f(t)\,dt$$
be the linear transformations in Examples 11 and 12 of Section 8.1. Find $(J \circ D)(f)$ for

(a) $f(x) = x^2 + 3x + 2$.

(b) $f(x) = \sin x$.

## Hint

Differentiate first, then integrate from $0$ to $x$. The Fundamental Theorem of Calculus simplifies the result.

## Solution

By the Fundamental Theorem of Calculus, $(J \circ D)(f) = \int_0^x f'(t)\,dt = f(x) - f(0)$.

(a) $f(0) = 2$, so $(J \circ D)(f) = x^2 + 3x + 2 - 2 = x^2 + 3x$. Check: $\int_0^x (2t + 3)\,dt = x^2 + 3x$.

(b) $f(0) = 0$, so $(J \circ D)(f) = \sin x$. Check: $\int_0^x \cos t\,dt = \sin x$.
