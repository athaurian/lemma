---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.19 (Warps and Morphs)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1019"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 719 / book p. 705)"
rubric_files: []
has_diagram: false
---

## Problem

(a) What can you say about the coefficients $c_1$, $c_2$, and $c_3$ that determine a convex combination $\mathbf{v} = c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3$ if $\mathbf{v}$ lies on one of the three vertices of the triangle determined by the three vectors $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{v}_3$?

(b) What can you say about the coefficients $c_1$, $c_2$, and $c_3$ that determine a convex combination $\mathbf{v} = c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3$ if $\mathbf{v}$ lies on one of the three sides of the triangle determined by the three vectors $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{v}_3$?

(c) What can you say about the coefficients $c_1$, $c_2$, and $c_3$ that determine a convex combination $\mathbf{v} = c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3$ if $\mathbf{v}$ lies in the interior of the triangle determined by the three vectors $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{v}_3$?

## Hint

The vertices of the triangle are $\mathbf{v}_1$, $\mathbf{v}_2$, $\mathbf{v}_3$, and the representation of a point in their triangle as a convex combination is unique when the vectors are noncollinear. Look at how many coefficients vanish.

## Solution

The vectors $\mathbf{v}_1$, $\mathbf{v}_2$, $\mathbf{v}_3$ are noncollinear, so each point of the triangle has a unique representation $c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3$ with $c_i \ge 0$ and $c_1+c_2+c_3 = 1$.

(a) At a vertex, two coefficients are zero: at $\mathbf{v}_1$, $c_1 = 1$ and $c_2 = c_3 = 0$.

(b) On a side (including its endpoints), at least one coefficient is zero, since the side opposite $\mathbf{v}_i$ consists of the points with $c_i = 0$.

(c) In the interior, none of the coefficients is zero: $c_i > 0$ for $i = 1, 2, 3$.
