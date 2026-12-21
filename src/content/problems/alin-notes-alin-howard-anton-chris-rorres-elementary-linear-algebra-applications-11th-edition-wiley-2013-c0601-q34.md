---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.11 (Computed Tomography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1011"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q34.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 637 / book p. 623)"
rubric_files: []
has_diagram: false
---

## Problem

The following three lines in the $x_1x_2$-plane,
$$L_1: x_2 = 1, \qquad L_2: x_1 - x_2 = 2, \qquad L_3: x_1 - x_2 = 0$$
do not have a common intersection. Draw an accurate sketch of the three lines and graphically perform several cycles of the orthogonal projections described in Algorithm 1, beginning with the initial point $x_0 = (0, 0)$. On the basis of your sketch, determine the three points of the limit cycle.

## Hint

$L_2$ and $L_3$ are parallel with slope $1$, and $L_1$ is horizontal. Projecting alternately onto the three lines bounces between them, and the limit cycle points satisfy the perpendicularity conditions of the previous exercise.

## Solution

The sketch: draw $L_1$ as the horizontal line $x_2 = 1$. The other two lines are parallel with slope $1$, namely $x_2 = x_1 - 2$ for $L_2$ and $x_2 = x_1$ for $L_3$. The line $L_1$ meets $L_3$ at $(1,1)$ and $L_2$ at $(3,1)$, and $L_2$ and $L_3$ never meet.

Starting at $x_0 = (0,0)$ and projecting orthogonally in the order $L_1, L_2, L_3$:
$$(0,0) \to \left(0,1\right) \to \left(\frac{3}{2}, -\frac{1}{2}\right) \to \left(\frac{1}{2}, \frac{1}{2}\right) \to \left(\frac{1}{2}, 1\right) \to \left(\frac{7}{4}, -\frac{1}{4}\right) \to \left(\frac{3}{4}, \frac{3}{4}\right) \to \cdots$$
The $L_3$ points converge to $(1,1)$, the $L_1$ points converge to $(1,1)$ as well, and the $L_2$ points converge to $(2,0)$. Therefore the limit cycle is
$$\mathbf{x}_1^* = (1, 1), \qquad \mathbf{x}_2^* = (2, 0), \qquad \mathbf{x}_3^* = (1, 1).$$
The cycle is degenerate: because $L_1$ and $L_3$ intersect at $(1,1)$, two of the three limit points coincide, and the iterates simply bounce back and forth along the segment from $(1,1)$ to $(2,0)$, which is perpendicular to the parallel lines $L_2$ and $L_3$. Indeed $\mathbf{x}_2^* - \mathbf{x}_1^* = (1,-1)$ is parallel to $(1,-1)$, the common normal of $L_2$ and $L_3$, while $\mathbf{x}_1^*$ lies on both $L_1$ and $L_3$.
