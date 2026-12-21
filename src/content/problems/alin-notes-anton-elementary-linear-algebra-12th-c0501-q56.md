---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q56.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 519)"
rubric_files: []
has_diagram: false
---

## Problem

Find the endpoints of the line segment that results when the line segment from $P(1, 2)$ to $Q(3, 4)$ is transformed by

(a) a compression with factor $\frac{1}{2}$ in the $y$-direction.

(b) a rotation of $30^\circ$ about the origin.

## Hint

Apply the matrix to each endpoint. A line segment maps to the segment joining the images of its endpoints.

## Solution

(a) $(x, y) \mapsto (x, y/2)$ gives

$$P(1, 2) \mapsto (1, 1), \quad Q(3, 4) \mapsto (3, 2).$$

(b) With $R = \begin{bmatrix} \frac{\sqrt{3}}{2} & -\frac{1}{2} \\ \frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix}$:

$$P \mapsto \left( \frac{\sqrt{3}}{2} - 1, \frac{1}{2} + \sqrt{3} \right), \quad Q \mapsto \left( \frac{3\sqrt{3}}{2} - 2, \frac{3}{2} + 2\sqrt{3} \right).$$
