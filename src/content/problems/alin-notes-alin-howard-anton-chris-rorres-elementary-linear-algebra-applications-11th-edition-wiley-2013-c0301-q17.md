---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Show that multiplication by

$$A = \begin{bmatrix} 3 & 1 \\ 6 & 2 \end{bmatrix}$$

maps each point in the plane onto the line $y = 2x$.

(b) It follows from part (a) that the noncollinear points $(1,0)$, $(0,1)$, $(-1,0)$ are mapped onto a line. Does this violate part (e) of Theorem 4.11.1?

## Hint

For (a), compute $A(x, y)$ and compare its two components. For (b), check whether $A$ is invertible before applying the theorem.

## Solution

(a) For a point $(x, y)$,

$$A\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3x + y \\ 6x + 2y \end{bmatrix} = \begin{bmatrix} 3x + y \\ 2(3x + y) \end{bmatrix}.$$

The second component is twice the first, so the image lies on the line $y = 2x$. Conversely, every point $(t, 2t)$ of that line is the image of $(t/3, 0)$, so the image is exactly the line.

(b) The images of the three points are

$$(1,0) \mapsto (3,6), \qquad (0,1) \mapsto (1,2), \qquad (-1,0) \mapsto (-3,-6),$$

which all lie on $y = 2x$ even though the original points are not collinear. This does not violate part (e) of Theorem 4.11.1, because that theorem assumes multiplication by an invertible matrix, and here

$$\det A = 3 \cdot 2 - 1 \cdot 6 = 0.$$

Part (e) would indeed fail for this singular matrix, which shows why the invertibility hypothesis is needed.
