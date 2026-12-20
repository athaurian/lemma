---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q451"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 38
question_label: "11.4 Exercise 38"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 588)"
rubric_files: []
has_diagram: false
---

## Problem

38. Let vectors $\mathbf{a}$, $\mathbf{b}$, and $\mathbf{c}$ with common initial point determine a tetrahedron, and let $\mathbf{m}$, $\mathbf{n}$, $\mathbf{p}$, and $\mathbf{q}$ be vectors perpendicular to the four faces, pointing outward, and having length equal to the area of the corresponding face. Show that $\mathbf{m} + \mathbf{n} + \mathbf{p} + \mathbf{q} = \mathbf{0}$.

## Hint

The area vector of a face is half a cross product of two edge vectors, and the sum telescopes when the tetrahedron is closed.

## Solution

Put one vertex at the origin and let the others have position vectors $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$. The area vector of the face spanned by $\mathbf{b}$ and $\mathbf{c}$ (pointing away from $\mathbf{a}$) is $\frac12(\mathbf{b}\times\mathbf{c})$, and similarly for the other faces. The face opposite the origin is spanned by $\mathbf{b}-\mathbf{a}$ and $\mathbf{c}-\mathbf{a}$, with area vector $\frac12[(\mathbf{b}-\mathbf{a})\times(\mathbf{c}-\mathbf{a})]$ pointing outward.

Summing the four outward area vectors:

$$\frac12(\mathbf{b}\times\mathbf{c}) + \frac12(\mathbf{c}\times\mathbf{a}) + \frac12(\mathbf{a}\times\mathbf{b}) - \frac12\left[(\mathbf{b}-\mathbf{a})\times(\mathbf{c}-\mathbf{a})\right].$$

Expanding the last term, $(\mathbf{b}-\mathbf{a})\times(\mathbf{c}-\mathbf{a}) = \mathbf{b}\times\mathbf{c} - \mathbf{b}\times\mathbf{a} - \mathbf{a}\times\mathbf{c} = \mathbf{b}\times\mathbf{c} + \mathbf{a}\times\mathbf{b} + \mathbf{c}\times\mathbf{a}$.

Substituting, all terms cancel:

$$\frac12\left[\mathbf{b}\times\mathbf{c} + \mathbf{c}\times\mathbf{a} + \mathbf{a}\times\mathbf{b} - \mathbf{b}\times\mathbf{c} - \mathbf{a}\times\mathbf{b} - \mathbf{c}\times\mathbf{a}\right] = \mathbf{0}.$$

Since each area vector is exactly the corresponding $\mathbf{m}$, $\mathbf{n}$, $\mathbf{p}$, or $\mathbf{q}$, their sum is $\mathbf{0}$.
