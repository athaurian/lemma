---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
---

## Problem

Let $W$ be the space spanned by $f = \sin x$ and $g = \cos x$.

(a) Show that for any value of $\theta$, $f_1 = \sin(x + \theta)$ and $g_1 = \cos(x + \theta)$ are vectors in $W$.

(b) Show that $f$ and $g$ form a basis for $W$.

## Hint

Use the addition formulas for sine and cosine. For (b), remember that $W$ is defined as the span of $f$ and $g$, and check linear independence by evaluating at two values of $x$.

## Solution

(a) By the addition formulas,

$$f_1 = \sin(x + \theta) = \cos\theta\,\sin x + \sin\theta\,\cos x = \cos\theta\, f + \sin\theta\, g$$

and

$$g_1 = \cos(x + \theta) = \cos\theta\,\cos x - \sin\theta\,\sin x = -\sin\theta\, f + \cos\theta\, g.$$

Both are linear combinations of $f$ and $g$, so both lie in $W = \operatorname{span}\{f, g\}$.

(b) By definition $W$ is spanned by $f$ and $g$. They are also linearly independent: if

$$c_1 \sin x + c_2 \cos x = 0$$

for all $x$, then evaluating at $x = 0$ gives $c_2 = 0$, and evaluating at $x = \pi/2$ gives $c_1 = 0$. Hence $\{f, g\}$ is a linearly independent spanning set, that is, a basis for $W$.
