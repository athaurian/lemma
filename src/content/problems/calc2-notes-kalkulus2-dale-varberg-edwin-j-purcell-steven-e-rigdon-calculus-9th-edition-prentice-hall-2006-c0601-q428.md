---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q428"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps123"
question_number: 39
question_label: "12.3 Exercise 39"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 643 / book p. 634)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $H$ be the hemispherical shell $x^2+y^2+(z-1)^2 = 1$, $0 \le z < 1$, shown in Figure 7, and let $D = \{(x,y,z): 1 \le z \le 2\}$. For each function defined below, determine its set of discontinuities within $D$.

(a) $f(x,y,z)$ is the time required for a particle dropped from $(x,y,z)$ to reach the level $z = 0$.

(b) $f(x,y,z)$ is the area of the inside of $H$ (assumed opaque) that can be seen from $(x,y,z)$.

(c) $f(x,y,z)$ is the area of the shadow of $H$ on the $xy$-plane due to a point light source at $(x,y,z)$.

(d) $f(x,y,z)$ is the distance along the shortest path from $(x,y,z)$ to $(0,0,0)$ that does not penetrate $H$.

## Hint

In each case the geometry changes when the point crosses the vertical cylinder $x^2+y^2 = 1$ through the rim of $H$, or when it reaches the rim circle itself.

## Solution

The shell $H$ is the lower hemisphere of radius 1 centered at $(0,0,1)$, with rim the circle $x^2+y^2 = 1$, $z = 1$. The region $D$ lies above it.

(a) If the shell blocks the particle, a drop from $(x,y,z)$ reaches $z=0$ only when $x^2+y^2 \ge 1$. When $x^2+y^2 < 1$ it lands on $H$. The time therefore jumps across the vertical cylinder $x^2+y^2 = 1$, which is the set of discontinuities.

(b) The visible area of $H$ varies continuously with the viewpoint except as it approaches the shell itself. Within $D$ the closest points of $H$ are the rim, so the discontinuities accumulate on the rim circle $x^2+y^2 = 1$, $z = 1$.

(c) The shadow area grows without bound as the light source approaches $H$, so again the discontinuity set is the rim circle $x^2+y^2 = 1$, $z = 1$ (the only points of $D$ where the distance to $H$ is zero).

(d) For $x^2+y^2 < 1$ the shortest path must skirt the shell, while for $x^2+y^2 \ge 1$ it is the straight segment to the origin. The distance jumps across the cylinder $x^2+y^2 = 1$.
