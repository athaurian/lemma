---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q501"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 48
question_label: "11.5 Exercise 48"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

48. In this exercise you will derive Kepler's First Law, that planets travel in elliptical orbits. We begin with the notation. Place the coordinate system so that the sun is at the origin and the planet's closest approach to the sun (the perihelion) is on the positive $x$-axis and occurs at time $t = 0$. Let $\mathbf{r}(t)$ denote the position vector and let $r(t) = \|\mathbf{r}(t)\|$ denote the distance from the sun at time $t$. Also, let $\theta(t)$ denote the angle that the vector $\mathbf{r}(t)$ makes with the positive $x$-axis at time $t$. Thus, $(r(t), \theta(t))$ is the polar coordinate representation of the planet's position. Let

$$\mathbf{u}_1 = \mathbf{r}/r = (\cos\theta)\mathbf{i} + (\sin\theta)\mathbf{j} \quad \text{and} \quad \mathbf{u}_2 = (-\sin\theta)\mathbf{i} + (\cos\theta)\mathbf{j}.$$

Vectors $\mathbf{u}_1$ and $\mathbf{u}_2$ are orthogonal unit vectors pointing in the directions of increasing $r$ and increasing $\theta$, respectively. Figure 12 summarizes this notation. We will often omit the argument $t$, but keep in mind that $r$, $\theta$, $\mathbf{u}_1$, and $\mathbf{u}_2$ are all functions of $t$. A prime indicates differentiation with respect to time $t$.

(a) Show that $\mathbf{u}_1' = \theta'\mathbf{u}_2$ and $\mathbf{u}_2' = -\theta'\mathbf{u}_1$.

(b) Show that the velocity and acceleration vectors satisfy

$$\mathbf{v} = r'\mathbf{u}_1 + r\theta'\mathbf{u}_2, \qquad \mathbf{a} = (r'' - r(\theta')^2)\mathbf{u}_1 + (2r'\theta' + r\theta'')\mathbf{u}_2.$$

(c) Use the fact that the only force acting on the planet is the gravity of the sun to express $\mathbf{a}$ as a multiple of $\mathbf{u}_1$, then explain how we can conclude that

$$r'' - r(\theta')^2 = \frac{-GM}{r^2}, \qquad 2r'\theta' + r\theta'' = 0.$$

(d) Consider $\mathbf{r}\times\mathbf{r}'$, which we showed in Example 8 was a constant vector, say $\mathbf{D}$. Use the result from (b) to show that $\mathbf{D} = r^2\theta'\mathbf{k}$.

(e) Substitute $t = 0$ to get $\mathbf{D} = r_0v_0\mathbf{k}$, where $r_0 = r(0)$ and $v_0 = \|\mathbf{v}(0)\|$. Then argue that $r^2\theta' = r_0v_0$ for all $t$.

(f) Make the substitution $q = r'$ and use the result from (c) to obtain the first-order (nonlinear) differential equation in $q$:

$$q\frac{dq}{dr} = \frac{r_0^2v_0^2}{r^3} - \frac{GM}{r^2}.$$

(g) Integrate with respect to $r$ on both sides of the above equation and use an initial condition to obtain

$$q^2 = 2GM\left(\frac{1}{r} - \frac{1}{r_0}\right) + v_0^2\left(1 - \frac{r_0^2}{r^2}\right).$$

(h) Substitute $p = 1/r$ into the above equation to obtain

$$\frac{r_0^2v_0^2}{(\theta')^2}\left(\frac{dp}{dt}\right)^2 = 2GM(p - p_0) + v_0^2\left(1 - \frac{p^2}{p_0^2}\right).$$

(i) Show that

$$\left(\frac{dp}{d\theta}\right)^2 = \left(p_0 - \frac{p_0^2GM}{v_0^2}\right)^2 - \left(p - \frac{p_0^2GM}{v_0^2}\right)^2.$$

(j) From part (i) we can immediately conclude that

$$\frac{dp}{d\theta} = \pm\sqrt{\left(p_0 - \frac{p_0^2GM}{v_0^2}\right)^2 - \left(p - \frac{p_0^2GM}{v_0^2}\right)^2}.$$

Explain why the minus sign is the correct sign in this case.

(k) Separate variables and integrate to obtain

$$\cos^{-1}\left(\frac{p - p_0^2GM/v_0^2}{p_0 - p_0^2GM/v_0^2}\right) = \theta.$$

(l) Finally, obtain $r$ as a function of $\theta$:

$$r = \frac{r_0(1 + e)}{1 + e\cos\theta}$$

where $e = \dfrac{r_0v_0^2}{GM} - 1$ is the eccentricity.

## Hint

Work with the orthonormal frame $(\mathbf{u}_1, \mathbf{u}_2)$ and use $p = 1/r$.

## Solution

(a) Differentiating $\mathbf{u}_1 = \langle\cos\theta, \sin\theta\rangle$ gives $\theta'\langle-\sin\theta, \cos\theta\rangle = \theta'\mathbf{u}_2$, and differentiating $\mathbf{u}_2$ gives $-\theta'\mathbf{u}_1$.

(b) $\mathbf{r} = r\mathbf{u}_1$, so $\mathbf{r}' = r'\mathbf{u}_1 + r\mathbf{u}_1' = r'\mathbf{u}_1 + r\theta'\mathbf{u}_2$. Differentiating again and using (a),

$$\mathbf{a} = (r'' - r(\theta')^2)\mathbf{u}_1 + (2r'\theta' + r\theta'')\mathbf{u}_2.$$

(c) Gravity pulls toward the sun, so $\mathbf{a} = -\frac{GM}{r^2}\mathbf{u}_1$, with no $\mathbf{u}_2$ component. Comparing with (b) gives both displayed equations.

(d) $\mathbf{D} = \mathbf{r}\times\mathbf{r}' = r\mathbf{u}_1\times(r'\mathbf{u}_1 + r\theta'\mathbf{u}_2) = r^2\theta'(\mathbf{u}_1\times\mathbf{u}_2) = r^2\theta'\mathbf{k}$.

(e) At $t = 0$ the planet is at perihelion, so $r'(0) = 0$ and $\mathbf{v}(0) = r_0\theta'(0)\mathbf{u}_2$. Since $\|\mathbf{v}(0)\| = v_0$, $r_0\theta'(0) = v_0$ and $\mathbf{D} = r_0v_0\mathbf{k}$. Since $\mathbf{D}$ is constant, $r^2\theta' = r_0v_0$ for all $t$.

(f) From (c), $r'' = r(\theta')^2 - GM/r^2$. With $\theta' = r_0v_0/r^2$,

$$r'' = \frac{r_0^2v_0^2}{r^3} - \frac{GM}{r^2}.$$

Since $q = r'$ and $dq/dt = (dq/dr)(dr/dt) = q\,dq/dr = r''$, the displayed equation follows.

(g) $\frac12 q^2 = -\frac{r_0^2v_0^2}{2r^2} + \frac{GM}{r} + C$. At $t = 0$, $r = r_0$ and $q = r'(0) = 0$, so $C = \frac{v_0^2}{2} - \frac{GM}{r_0}$. Hence

$$q^2 = 2GM\left(\frac1r - \frac1{r_0}\right) + v_0^2\left(1 - \frac{r_0^2}{r^2}\right).$$

(h) $p = 1/r$ and $p_0 = 1/r_0$. Since $r' = -p'/p^2$, $q^2 = (dp/dt)^2/p^4$, and $\theta' = r_0v_0p^2$. Dividing (g) by $p^4 = (\theta'/(r_0v_0))^2$ gives the displayed equation.

(i) In (h), multiply out using $\theta' = r_0v_0p^2$:

$$\left(\frac{dp}{d\theta}\right)^2 = \frac{(dp/dt)^2}{(\theta')^2} = 2GM(p - p_0)\frac{1}{r_0^2v_0^2} + \frac{v_0^2}{r_0^2v_0^2}\left(1 - \frac{p^2}{p_0^2}\right).$$

Expanding and comparing with the right side of (i) (a difference of squares with $B = p_0^2GM/v_0^2$) gives the identity.

(j) At $\theta = 0$ the planet is at perihelion, so $p = p_0$ is maximal and thereafter $p$ decreases as $\theta$ increases. Hence $dp/d\theta < 0$, so the minus sign is correct.

(k) Write $B = p_0^2GM/v_0^2$ and $A = p_0 - B$. Then $\int\frac{dp}{\sqrt{A^2 - (p - B)^2}} = -\int d\theta$ gives $\cos^{-1}\frac{p-B}{A} = -\theta + C$. At $\theta = 0$, $p = p_0$ and $(p_0 - B)/A = 1$, so $C = 0$ and $\cos^{-1}\frac{p-B}{A} = \theta$ (cosine is even, so the sign of $\theta$ does not matter).

(l) From (k), $p = B + A\cos\theta$, so

$$r = \frac{1}{p} = \frac{v_0^2r_0^2}{GM + (r_0v_0^2 - GM)\cos\theta} = \frac{r_0(1 + e)}{1 + e\cos\theta},$$

with $e = \frac{r_0v_0^2}{GM} - 1$. For $0 \le e < 1$ this is an ellipse with focus at the sun, which is Kepler's First Law.
