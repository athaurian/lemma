---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 50
question_label: "16"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Show that the following sets of functions are subspaces of $F(-\infty, \infty)$.

(a) All continuous functions on $(-\infty, \infty)$.

(b) All differentiable functions on $(-\infty, \infty)$.

(c) All differentiable functions on $(-\infty, \infty)$ that satisfy $\mathbf{f}' + 2\mathbf{f} = 0$.

## Hint

Use the calculus facts that sums and constant multiples of continuous or differentiable functions keep those properties, and check the differential equation is linear.

## Solution

(a) If $f$ and $g$ are continuous, then $f + g$ and $kf$ are continuous by standard theorems of calculus, and the zero function is continuous.

(b) If $f$ and $g$ are differentiable, then $(f + g)' = f' + g'$ and $(kf)' = kf'$ exist, and the zero function is differentiable.

(c) If $f' + 2f = 0$ and $g' + 2g = 0$, then
$$(f + g)' + 2(f + g) = (f' + 2f) + (g' + 2g) = 0, \qquad (kf)' + 2(kf) = k(f' + 2f) = 0,$$
and the zero function satisfies the equation. So this set is closed under both operations, and it is a subspace.
