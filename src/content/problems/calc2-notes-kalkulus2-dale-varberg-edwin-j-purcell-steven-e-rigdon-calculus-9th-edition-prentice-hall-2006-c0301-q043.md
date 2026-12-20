---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q043"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"

source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

A point $P$ on the rim of a wheel of radius $a$ is initially at the origin. As the wheel rolls to the right along the $x$-axis, $P$ traces out a curve called a cycloid (see Figure 18). Derive parametric equations for the cycloid as follows. The parameter is $\theta$.

(a) Show that $\overline{OT} = a\theta$.

(b) Convince yourself that $\overline{PQ} = a\sin\theta$, $\overline{QC} = a\cos\theta$, $0 \le \theta \le \pi/2$.

(c) Show that $x = a(\theta - \sin\theta)$, $y = a(1 - \cos\theta)$.

## Hint

The wheel rolls without slipping, so the arc of the rim that has touched the ground equals the horizontal distance traveled. Use the right triangle $PCQ$.

## Solution

Let $T$ be the point where the wheel touches the $x$-axis, $C$ the center of the wheel, and $Q$ the point on the vertical through $C$ at the height of $P$.

(a) Rolling without slipping means that the arc $PT$ of the rim that has been laid down on the ground equals the distance $OT$ traveled along the $x$-axis. After the wheel has turned through the angle $\theta$, that arc has length $a\theta$. Hence $\overline{OT} = a\theta$.

(b) The angle at $C$ between $CP$ and $CQ$ is $\theta$, and $CP = a$ is a radius. In the right triangle $PCQ$ with hypotenuse $a$,

$$\overline{PQ} = a\sin\theta, \qquad \overline{QC} = a\cos\theta.$$

(c) The center is $C = (a\theta, a)$, one radius above the ground. The point $P$ is $\overline{PQ}$ to the left of the vertical through $C$ and $\overline{QC}$ below $C$. Therefore

$$x = \overline{OT} - \overline{PQ} = a\theta - a\sin\theta, \qquad y = a - \overline{QC} = a - a\cos\theta,$$

that is, $x = a(\theta - \sin\theta)$ and $y = a(1 - \cos\theta)$. The same formulas remain valid for all $\theta$, since they just continue the rotation.
