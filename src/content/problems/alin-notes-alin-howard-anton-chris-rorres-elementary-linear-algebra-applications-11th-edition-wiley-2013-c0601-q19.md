---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.9 (Computer Graphics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex109"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 616 / book p. 602)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that a view with coordinate matrix $P$ is to be rotated through an angle $\theta$ about an axis through the origin and specified by two angles $\alpha$ and $\beta$ (see Figure Ex-6). If $P'$ is the coordinate matrix of the rotated view, find rotation matrices $R_1$, $R_2$, $R_3$, $R_4$, and $R_5$ such that
$$P' = R_5R_4R_3R_2R_1P.$$

[Hint: The desired rotation can be accomplished in the following five steps:

1. Rotate through an angle of $\beta$ about the $y$-axis.
2. Rotate through an angle of $\alpha$ about the $z$-axis.
3. Rotate through an angle of $\theta$ about the $y$-axis.
4. Rotate through an angle of $-\alpha$ about the $z$-axis.
5. Rotate through an angle of $-\beta$ about the $y$-axis.]

## Hint

Take the hint literally: the first two rotations carry the $y$-axis onto the desired axis, the third rotates by $\theta$ about the $y$-axis, and the last two undo the first two.

## Solution

The five rotation matrices are
$$R_1 = R_y(\beta) = \begin{bmatrix} \cos\beta & 0 & \sin\beta \\ 0 & 1 & 0 \\ -\sin\beta & 0 & \cos\beta \end{bmatrix}, \qquad R_2 = R_z(\alpha) = \begin{bmatrix} \cos\alpha & -\sin\alpha & 0 \\ \sin\alpha & \cos\alpha & 0 \\ 0 & 0 & 1 \end{bmatrix},$$
$$R_3 = R_y(\theta) = \begin{bmatrix} \cos\theta & 0 & \sin\theta \\ 0 & 1 & 0 \\ -\sin\theta & 0 & \cos\theta \end{bmatrix}, \qquad R_4 = R_z(-\alpha) = \begin{bmatrix} \cos\alpha & \sin\alpha & 0 \\ -\sin\alpha & \cos\alpha & 0 \\ 0 & 0 & 1 \end{bmatrix},$$
$$R_5 = R_y(-\beta) = \begin{bmatrix} \cos\beta & 0 & -\sin\beta \\ 0 & 1 & 0 \\ \sin\beta & 0 & \cos\beta \end{bmatrix}.$$

Since $R_4 = R_2^{-1}$ and $R_5 = R_1^{-1}$, the product is a similarity,
$$R_5R_4R_3R_2R_1 = (R_2R_1)^{-1}R_3(R_2R_1),$$
so it is the rotation by $\theta$ about the axis
$$(R_2R_1)^{-1}\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} = R_y(-\beta)R_z(-\alpha)\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} \sin\alpha\cos\beta \\ \cos\alpha \\ \sin\alpha\sin\beta \end{bmatrix},$$
which is exactly the axis specified by the two angles $\alpha$ and $\beta$ in Figure Ex-6: $\alpha$ is the angle from the $y$-axis and $\beta$ is the azimuth in the $xz$-plane. The first two rotations carry the $y$-axis to the axis, the middle rotation turns by $\theta$ about it, and the last two rotations bring the frame back.
