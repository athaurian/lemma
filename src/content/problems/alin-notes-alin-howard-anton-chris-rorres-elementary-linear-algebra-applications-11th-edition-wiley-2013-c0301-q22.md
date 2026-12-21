---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q22.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
---

## Problem

Find the endpoints of the line segment that results when the line segment from $P(1, 2)$ to $Q(3, 4)$ is transformed by

(a) a compression with factor $1/2$ in the $y$-direction.

(b) a rotation of $30^\circ$ about the origin.

## Hint

A linear operator maps the segment $PQ$ to the segment joining the images of $P$ and $Q$, so it is enough to transform the two endpoints.

## Solution

(a) The compression is multiplication by $\begin{bmatrix} 1 & 0 \\ 0 & 1/2 \end{bmatrix}$, so

$$P(1,2) \mapsto (1,1), \qquad Q(3,4) \mapsto (3,2).$$

The image is the segment from $(1,1)$ to $(3,2)$.

(b) A rotation through $30^\circ$ is multiplication by

$$R = \begin{bmatrix} \cos 30^\circ & -\sin 30^\circ \\ \sin 30^\circ & \cos 30^\circ \end{bmatrix} = \begin{bmatrix} \sqrt{3}/2 & -1/2 \\ 1/2 & \sqrt{3}/2 \end{bmatrix}.$$

Then

$$P(1,2) \mapsto \left(\frac{\sqrt{3}}{2} - 1,\quad \frac{1}{2} + \sqrt{3}\right), \qquad Q(3,4) \mapsto \left(\frac{3\sqrt{3}}{2} - 2,\quad \frac{3}{2} + 2\sqrt{3}\right).$$

The image is the segment between these two points.
