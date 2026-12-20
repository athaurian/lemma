---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q419
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 53
question_label: '53'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q419.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF pp. 193-194 / book pp. 184-185)
has_diagram: false
---

## Problem

Each of the following functions is periodic. Use a graphing calculator or a CAS to plot the graph of each of the following functions over one full period with the center of the interval located at the origin. Determine the coordinates of any of the global extrema and any inflection points. You should be able to give answers that are accurate to at least one decimal place.

(a) $f(x) = 2\sin x + \cos^2 x$

(b) $f(x) = 2\sin x + \sin^2 x$

(c) $f(x) = \cos 2x - 2\cos x$

(d) $f(x) = \sin 3x - \sin x$

(e) $f(x) = \sin 2x - \cos 3x$

## Hint

All five have period $2\pi$, so examine $[-\pi,\pi]$. Solve $f'(x)=0$ for the extrema and $f''(x)=0$ for inflection points, and compare the values at critical points with the endpoint values.

## Solution

One full period centered at the origin is $[-\pi, \pi]$ for each function.

(a) $f(x) = 2\sin x + \cos^2 x$. Here $f'(x) = 2\cos x - 2\sin x\cos x = 2\cos x\,(1 - \sin x)$, so the critical points are $x = \pm\tfrac{\pi}{2}$. Since $f(\tfrac{\pi}{2}) = 2$ and $f(-\tfrac{\pi}{2}) = -2$ (endpoints give $f(\pm\pi) = 1$):
$$\text{global max } \left(\tfrac{\pi}{2}, 2\right) \approx (1.6, 2.0), \qquad \text{global min } \left(-\tfrac{\pi}{2}, -2\right) \approx (-1.6, -2.0).$$
$f''(x) = -2\sin x - 2\cos 2x = 0$ gives $\sin x = -\tfrac12$ (the root $\sin x = 1$ gives no sign change), so the inflection points are
$$\left(-\tfrac{\pi}{6}, -\tfrac14\right) \approx (-0.5, -0.3), \qquad \left(-\tfrac{5\pi}{6}, -\tfrac14\right) \approx (-2.6, -0.3).$$

(b) $f(x) = 2\sin x + \sin^2 x$. $f'(x) = 2\cos x\,(1 + \sin x)$: critical points $x = \pm\tfrac{\pi}{2}$ (the root at $\sin x = -1$ is not a sign change). With $f(\tfrac{\pi}{2}) = 3$, $f(-\tfrac{\pi}{2}) = -1$ and $f(\pm\pi) = 0$:
$$\text{global max } \left(\tfrac{\pi}{2}, 3\right) \approx (1.6, 3.0), \qquad \text{global min } \left(-\tfrac{\pi}{2}, -1\right) \approx (-1.6, -1.0).$$
$f''(x) = -2(2\sin x - 1)(\sin x + 1)$ vanishes at $\sin x = \tfrac12$, giving the inflection points
$$\left(\tfrac{\pi}{6}, \tfrac54\right) \approx (0.5, 1.3), \qquad \left(\tfrac{5\pi}{6}, \tfrac54\right) \approx (2.6, 1.3).$$

(c) $f(x) = \cos 2x - 2\cos x$. $f'(x) = 2\sin x\,(1 - 2\cos x)$: critical points $x = 0, \pm\tfrac{\pi}{3}$ (and $\pm\pi$ as endpoints). With $f(0) = -1$, $f(\pm\tfrac{\pi}{3}) = -\tfrac32$ and $f(\pm\pi) = 3$:
$$\text{global max } (\pm\pi, 3) \approx (\pm 3.1, 3.0), \qquad \text{global min } \left(\pm\tfrac{\pi}{3}, -\tfrac32\right) \approx (\pm 1.0, -1.5).$$
$f''(x) = -4\cos 2x + 2\cos x = 0$ gives $\cos x = \tfrac{1 \pm \sqrt{33}}{8}$, i.e. the inflection points
$$(\pm 0.568, -1.265) \text{ and } (\pm 2.206, 0.890).$$

(d) $f(x) = \sin 3x - \sin x$. $f'(x) = 3\cos 3x - \cos x$ has the zeros $x \approx \pm 0.421, \pm 1.571, \pm 2.721$, where $f \approx \mp 0.544, \pm 2, \pm 0.544$ respectively. Since $f(\pm\pi) = 0$:
$$\text{global max } \left(-\tfrac{\pi}{2}, 2\right) \approx (-1.6, 2.0), \qquad \text{global min } \left(\tfrac{\pi}{2}, -2\right) \approx (1.6, -2.0).$$
$f''(x) = -9\sin 3x + \sin x = 2\sin x\,(18\sin^2 x - 13) = 0$ gives the inflection points
$$(0, 0), \quad (\pm 1.016, \mp 0.755), \quad (\pm 2.126, \mp 0.755).$$

(e) $f(x) = \sin 2x - \cos 3x$. $f'(x) = 2\cos 2x + 3\sin 3x$ has six zeros in $[-\pi,\pi]$, at
$$x \approx -2.925, -1.914, -1.228, -0.217, 0.967, 2.174,$$
with values $f \approx 1.216, -0.223, 0.223, -1.216, 1.906, -1.906$ respectively (endpoints $f(\pm\pi) = 1$). Hence
$$\text{global max } (0.967, 1.906), \qquad \text{global min } (2.174, -1.906).$$
The inflection points, from $f''(x) = -4\sin 2x + 9\cos 3x = 0$, are approximately
$$(-2.469, 0.542), \quad (-\tfrac{\pi}{2}, 0), \quad (-0.673, -0.542), \quad (0.413, 0.408), \quad (\tfrac{\pi}{2}, 0), \quad (2.729, -0.408).$$

$$
\boxed{\begin{array}{l}
\text{(a) max } (1.6, 2.0), \text{ min } (-1.6, -2.0); \text{ inflections } (-0.5, -0.3), (-2.6, -0.3) \\
\text{(b) max } (1.6, 3.0), \text{ min } (-1.6, -1.0); \text{ inflections } (0.5, 1.3), (2.6, 1.3) \\
\text{(c) max } (\pm 3.1, 3.0), \text{ min } (\pm 1.0, -1.5); \text{ inflections } (\pm 0.6, -1.3), (\pm 2.2, 0.9) \\
\text{(d) max } (-1.6, 2.0), \text{ min } (1.6, -2.0); \text{ inflections } (0,0), (\pm 1.0, \mp 0.8), (\pm 2.1, \mp 0.8) \\
\text{(e) max } (1.0, 1.9), \text{ min } (2.2, -1.9); \text{ six inflections (see above)}
\end{array}}
$$
