---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.19 (Warps and Morphs)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1019"
question_number: 4
question_label: "4"
language: "en"
topics:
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

(a) Exhibit a triangulation of the points in Figure 10.19.4 in which the points $\mathbf{v}_3$, $\mathbf{v}_5$, and $\mathbf{v}_6$ form the vertices of a single triangle.

(b) Exhibit a triangulation of the points in Figure 10.19.4 in which the points $\mathbf{v}_2$, $\mathbf{v}_5$, and $\mathbf{v}_7$ do not form the vertices of a single triangle.

## Hint

A triangulation is a maximal set of nonintersecting segments whose union is the rectangle. Start from the required triangle and extend outward without crossings.

## Solution

The points of Figure 10.19.4 are $\mathbf{v}_1$ (top left), $\mathbf{v}_2$ (top right), $\mathbf{v}_3$ (interior, upper), $\mathbf{v}_4$ (left side), $\mathbf{v}_5$ (interior, middle), $\mathbf{v}_6$ (bottom left), $\mathbf{v}_7$ (bottom right). A triangulation has $m = 2(7)-2-5 = 7$ triangles.

(a) One triangulation containing the triangle $\mathbf{v}_3\mathbf{v}_5\mathbf{v}_6$ is
$$\{\mathbf{v}_1\mathbf{v}_2\mathbf{v}_3,\ \mathbf{v}_1\mathbf{v}_3\mathbf{v}_4,\ \mathbf{v}_3\mathbf{v}_4\mathbf{v}_6,\ \mathbf{v}_3\mathbf{v}_5\mathbf{v}_6,\ \mathbf{v}_2\mathbf{v}_3\mathbf{v}_5,\ \mathbf{v}_2\mathbf{v}_5\mathbf{v}_7,\ \mathbf{v}_5\mathbf{v}_6\mathbf{v}_7\}.$$
The segments do not cross and their union is the whole rectangle.

(b) One triangulation in which $\mathbf{v}_2\mathbf{v}_5\mathbf{v}_7$ is not a triangle is
$$\{\mathbf{v}_1\mathbf{v}_2\mathbf{v}_3,\ \mathbf{v}_1\mathbf{v}_3\mathbf{v}_4,\ \mathbf{v}_2\mathbf{v}_3\mathbf{v}_5,\ \mathbf{v}_3\mathbf{v}_4\mathbf{v}_5,\ \mathbf{v}_4\mathbf{v}_5\mathbf{v}_6,\ \mathbf{v}_5\mathbf{v}_6\mathbf{v}_7,\ \mathbf{v}_3\mathbf{v}_5\mathbf{v}_7\}.$$
Here the segment $\mathbf{v}_2\mathbf{v}_5$ is not an edge, so $\mathbf{v}_2$, $\mathbf{v}_5$, $\mathbf{v}_7$ do not bound a single triangle.
