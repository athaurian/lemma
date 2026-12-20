---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q316"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 72
question_label: "10.2 Exercise 72"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q316.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Statement depends on a printed figure on page 531"
---

## Problem

The wheel in Figure 20 is rotating at $1$ radian per second so that $Q$ has coordinates $(a\cos t, a\sin t)$. Find the coordinates $(x, y)$ of $R$ at time $t$ and show that it is traveling in an elliptical path. Note: $PQR$ is a right triangle when $P \neq R$ and $R \neq Q$.

## Hint

In Figure 20, $Q$ lies on the circle of radius $a$, $P$ lies on the concentric circle of radius $b$ along $OQ$, and $R$ is the corner of the right triangle, directly below $Q$ and directly to the right of $P$.

## Solution

Figure 20 shows two concentric circles, of radii $a$ and $b$, centered at the origin. At time $t$ the point $Q$ on the outer circle is

$$Q = (a\cos t, a\sin t),$$

and $P$ is where $OQ$ meets the inner circle, so

$$P = (b\cos t, b\sin t).$$

The triangle $PQR$ has its right angle at $R$, with $PR$ horizontal and $RQ$ vertical. Hence $R$ has the $x$-coordinate of $Q$ and the $y$-coordinate of $P$:

$$R = (a\cos t, b\sin t).$$

Therefore

$$\frac{x^2}{a^2} + \frac{y^2}{b^2} = \cos^2 t + \sin^2 t = 1,$$

so $R$ travels along the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.
