---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

21. A linear operator on $R^2$ is called rigid if it does not change the lengths of vectors, and it is called angle preserving if it does not change the angle between nonzero vectors.
(a) Identify two different types of linear operators that are rigid.
(b) Identify two different types of linear operators that are angle preserving.
(c) Are there any linear operators on $R^2$ that are rigid and not angle preserving? Angle preserving and not rigid? Justify your answer.

## Hint

Rigid means norm preserving, which in matrix terms means orthogonal. Angle preserving allows a uniform scaling factor.

## Solution

(a) Rotations and reflections are rigid, since each preserves lengths. More generally every operator with an orthogonal standard matrix is rigid.
(b) Rotations and dilations (multiplication by a positive scalar) are angle preserving, as are reflections. More generally $T(\mathbf{x}) = cQ\mathbf{x}$ with $Q$ orthogonal and $c > 0$ preserves angles.
(c) No rigid operator fails to preserve angles: if $\|T(\mathbf{x})\| = \|\mathbf{x}\|$ for all $\mathbf{x}$, then
$$\cos\angle(T\mathbf{x},T\mathbf{y}) = \frac{\langle T\mathbf{x},T\mathbf{y}\rangle}{\|T\mathbf{x}\|\|T\mathbf{y}\|} = \frac{\langle \mathbf{x},\mathbf{y}\rangle}{\|\mathbf{x}\|\|\mathbf{y}\|},$$
so angles are preserved. Yes, there are angle-preserving operators that are not rigid: any dilation $T(\mathbf{x}) = c\mathbf{x}$ with $c > 0$, $c \neq 1$, preserves angles but changes lengths.
