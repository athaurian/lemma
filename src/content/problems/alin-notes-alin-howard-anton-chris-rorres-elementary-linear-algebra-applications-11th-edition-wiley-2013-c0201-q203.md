---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q203"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 203
question_label: "11"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A25, Answers to Exercises)"
has_diagram: false
---

## Problem

Let $S = \{\mathbf{e}_1, \mathbf{e}_2\}$ be the standard basis for $\mathbb{R}^2$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2\}$ be the basis that results when the vectors in $S$ are reflected about the line that makes an angle $\theta$ with the positive $x$-axis.

(a) Find the transition matrix $P_{B \to S}$.

(b) Let $P = P_{B \to S}$ and show that $P^T = P_{S \to B}$.

## Hint

The reflection of a unit vector at angle $\alpha$ is the unit vector at angle $2\theta - \alpha$.

## Solution

(a) Reflection about the line at angle $\theta$ maps a unit vector at angle $\alpha$ to the unit vector at angle $2\theta - \alpha$. Hence
$$\mathbf{v}_1 = (\cos 2\theta, \sin 2\theta), \qquad \mathbf{v}_2 = (\sin 2\theta, -\cos 2\theta),$$
and
$$P = P_{B \to S} = \begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix}.$$

(b) $P$ is symmetric and $P^2 = I$:
$$P^2 = \begin{bmatrix} \cos^2 2\theta + \sin^2 2\theta & \cos 2\theta\sin 2\theta - \sin 2\theta\cos 2\theta \\ \sin 2\theta\cos 2\theta - \cos 2\theta\sin 2\theta & \sin^2 2\theta + \cos^2 2\theta \end{bmatrix} = I.$$
So $P_{S \to B} = P^{-1} = P = P^T$.

## Rubric Notes

Official answer (Answers to Exercises, p. A25): 11. (a) $\begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix}$
