---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1053
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 53
question_label: '53'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

53. To derive the equation of a hanging cable (catenary), we consider the section $AP$ from the lowest point $A$ to a general point $P(x, y)$ (see Figure 6) and imagine the rest of the cable to have been removed.

The forces acting on the cable are
1. $H =$ horizontal tension pulling at $A$;
2. $T =$ tangential tension pulling at $P$;
3. $W = \delta s =$ weight of $s$ feet of cable of density $\delta$ pounds per foot.

To be in equilibrium, the horizontal and vertical components of $T$ must just balance $H$ and $W$, respectively. Thus, $T \cos \phi = H$ and $T \sin \phi = W = \delta s$, and so
$$\frac{T \sin \phi}{T \cos \phi} = \tan \phi = \frac{\delta s}{H}.$$
But since $\tan \phi = dy/dx$, we get
$$\frac{dy}{dx} = \frac{\delta s}{H}$$
and therefore
$$\frac{d^2y}{dx^2} = \frac{\delta}{H}\frac{ds}{dx} = \frac{\delta}{H}\sqrt{1 + \left(\frac{dy}{dx}\right)^2}.$$
Now show that $y = a\cosh(x/a) + C$ satisfies this differential equation with $a = H/\delta$.

## Hint

Compute $y'$ and $y''$ for $y = a\cosh(x/a) + C$ and substitute into the right side of the differential equation, using $1 + \sinh^2 = \cosh^2$.

## Solution

With $y = a\cosh(x/a) + C$,
$$y' = a\sinh\left(\frac{x}{a}\right)\cdot\frac{1}{a} = \sinh\left(\frac{x}{a}\right),\qquad y'' = \frac{1}{a}\cosh\left(\frac{x}{a}\right).$$
Since $a = H/\delta$, the right side of the differential equation is
$$\frac{\delta}{H}\sqrt{1 + (y')^2} = \frac{1}{a}\sqrt{1 + \sinh^2\left(\frac{x}{a}\right)} = \frac{1}{a}\cosh\left(\frac{x}{a}\right) = y''.$$
So the equation is satisfied for any constants $a > 0$ and $C$.
