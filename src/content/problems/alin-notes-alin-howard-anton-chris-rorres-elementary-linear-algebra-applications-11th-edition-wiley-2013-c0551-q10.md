---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.3, Exercise Set 10.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es103"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 563 / book p. 549)"
rubric_files: []
has_diagram: false
---

## Problem

Derive the expressions for $a_i$ and $c_i$ in Equations (14) of Theorem 10.3.1.

## Hint

Differentiate $S_i$ twice and evaluate at both endpoints of $[x_i, x_{i+1}]$ to get $a_i$, then impose $S_i(x_{i+1}) = y_{i+1}$ to get $c_i$.

## Solution

On $[x_i, x_{i+1}]$ the spline is
$$S_i(x) = a_i(x-x_i)^3 + b_i(x-x_i)^2 + c_i(x-x_i) + d_i,$$
so
$$S_i''(x) = 6a_i(x-x_i) + 2b_i.$$
By definition $S_i''(x_i) = M_i$ and $S_i''(x_{i+1}) = M_{i+1}$. Evaluating at the endpoints and writing $h = x_{i+1} - x_i$ gives
$$2b_i = M_i, \qquad 6a_i h + 2b_i = M_{i+1}.$$
The first equation gives $b_i = \frac{M_i}{2}$, and substituting into the second gives $6a_i h = M_{i+1} - M_i$, hence
$$a_i = \frac{M_{i+1} - M_i}{6h}.$$
For $c_i$ use the interpolation condition at the right endpoint, $S_i(x_{i+1}) = y_{i+1}$, together with $d_i = y_i$:
$$a_i h^3 + b_i h^2 + c_i h + y_i = y_{i+1}.$$
Therefore
$$c_i = \frac{y_{i+1} - y_i}{h} - a_i h^2 - b_i h = \frac{y_{i+1} - y_i}{h} - \frac{(M_{i+1} - M_i)h}{6} - \frac{M_i h}{2} = \frac{y_{i+1} - y_i}{h} - \frac{(M_{i+1} + 2M_i)h}{6}.$$
