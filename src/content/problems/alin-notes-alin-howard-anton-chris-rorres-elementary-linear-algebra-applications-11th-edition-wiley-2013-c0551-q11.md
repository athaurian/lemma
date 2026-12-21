---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.3, Exercise Set 10.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es103"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 563 / book p. 549)"
rubric_files: []
has_diagram: false
---

## Problem

The six points
$$(0, .00000), (.2, .19867), (.4, .38942), (.6, .56464), (.8, .71736), (1.0, .84147)$$
lie on the graph of $y = \sin x$, where $x$ is in radians.

(a) Find the portion of the parabolic runout spline that interpolates these six points for $.4 \le x \le .6$. Maintain an accuracy of five decimal places in your calculations.

(b) Calculate $S(.5)$ for the spline you found in part (a). What is the percentage error of $S(.5)$ with respect to the "exact" value of $\sin(.5) = .47943$?

## Hint

With $n = 6$ and $h = .2$, the parabolic runout conditions are $M_1 = M_2$ and $M_6 = M_5$, so system (21) has four unknowns $M_2, \ldots, M_5$. Then use Equations (14) on the interval $[.4, .6]$ (index $i = 3$).

## Solution

Here $h = .2$, $n = 6$, and the second differences of the data are
$$\begin{aligned} y_1 - 2y_2 + y_3 &= -.00792, \\ y_2 - 2y_3 + y_4 &= -.01553, \\ y_3 - 2y_4 + y_5 &= -.02250, \\ y_4 - 2y_5 + y_6 &= -.02861. \end{aligned}$$
Multiplying by $6/h^2 = 150$ gives the right-hand side $(-1.188, -2.3295, -3.375, -4.2915)$ of the parabolic runout system
$$\begin{bmatrix} 5 & 1 & 0 & 0 \\ 1 & 4 & 1 & 0 \\ 0 & 1 & 4 & 1 \\ 0 & 0 & 1 & 5 \end{bmatrix} \begin{bmatrix} M_2 \\ M_3 \\ M_4 \\ M_5 \end{bmatrix} = \begin{bmatrix} -1.188 \\ -2.3295 \\ -3.375 \\ -4.2915 \end{bmatrix},$$
together with $M_1 = M_2$ and $M_6 = M_5$. Solving,
$$M_1 = M_2 = -.15676, \quad M_3 = -.40421, \quad M_4 = -.55592, \quad M_5 = M_6 = -.74712.$$

(a) For $i = 3$ (the interval $[.4, .6]$), Equations (14) give
$$a_3 = \frac{M_4 - M_3}{6h} = -.12643, \qquad b_3 = \frac{M_3}{2} = -.20210,$$
$$c_3 = \frac{y_4 - y_3}{h} - \frac{(M_4 + 2M_3)h}{6} = .92158, \qquad d_3 = y_3 = .38942.$$
Thus
$$S(x) = -.12643(x-.4)^3 - .20210(x-.4)^2 + .92158(x-.4) + .38942, \qquad .4 \le x \le .6.$$

(b) At $x = .5$,
$$S(.5) = -.12643(.001) - .20210(.01) + .92158(.1) + .38942 = .47943$$
(more precisely $.4794303125$). Since $\sin(.5) = .47943$, the percentage error is
$$\frac{|.4794303125 - .47943|}{.47943} \cdot 100 \approx .000065\%.$$
