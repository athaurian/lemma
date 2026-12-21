---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q159"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q159.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

34. The graph in an $xyz$-coordinate system of an equation of form $ax^2 + by^2 + cz^2 = 1$ in which $a$, $b$, and $c$ are positive is a surface called a central ellipsoid in standard position (see the accompanying figure). This is the three-dimensional generalization of the ellipse $ax^2 + by^2 = 1$ in the $xy$-plane. The intersections of the ellipsoid $ax^2 + by^2 + cz^2 = 1$ with the coordinate axes determine three line segments called the axes of the ellipsoid. If a central ellipsoid is rotated about the origin so two or more of its axes do not coincide with any of the coordinate axes, then the resulting equation will have one or more cross product terms.

(a) Show that the equation
$$\frac{4}{3}x^2 + \frac{4}{3}y^2 + \frac{4}{3}z^2 + \frac{4}{3}xy + \frac{4}{3}xz + \frac{4}{3}yz = 1$$
represents an ellipsoid, and find the lengths of its axes. [Suggestion: Write the equation in the form $\mathbf{x}^TA\mathbf{x} = 1$ and make an orthogonal change of variable to eliminate the cross product terms.]

(b) What property must a symmetric $3 \times 3$ matrix have in order for the equation $\mathbf{x}^TA\mathbf{x} = 1$ to represent an ellipsoid?

## Hint

For (a) the matrix is $\frac{4}{3}\begin{bmatrix} 1 & 1/2 & 1/2 \\ 1/2 & 1 & 1/2 \\ 1/2 & 1/2 & 1 \end{bmatrix}$ with eigenvalues $8/3$ and $2/3$ (twice).

## Solution

(a) The equation is $\mathbf{x}^TA\mathbf{x} = 1$ with
$$A = \begin{bmatrix} \frac{4}{3} & \frac{2}{3} & \frac{2}{3} \\ \frac{2}{3} & \frac{4}{3} & \frac{2}{3} \\ \frac{2}{3} & \frac{2}{3} & \frac{4}{3} \end{bmatrix}.$$
Its eigenvalues are $\frac{8}{3}$ and $\frac{2}{3}$ (twice). An orthogonal change of variable gives
$$\frac{8}{3}x'^2 + \frac{2}{3}y'^2 + \frac{2}{3}z'^2 = 1,$$
or
$$\frac{x'^2}{3/8} + \frac{y'^2}{3/2} + \frac{z'^2}{3/2} = 1,$$
which is an ellipsoid. The axes have lengths
$$2\sqrt{\frac{3}{8}} = \sqrt{\frac{3}{2}}, \qquad 2\sqrt{\frac{3}{2}} = \sqrt{6}, \qquad \sqrt{6}.$$

(b) $A$ must be positive definite, that is, all its eigenvalues must be positive. Then $\mathbf{x}^TA\mathbf{x} = 1$ becomes $\sum \lambda_i y_i^2 = 1$ with $\lambda_i > 0$, which is an ellipsoid.
