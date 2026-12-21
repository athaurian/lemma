---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q201"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 201
question_label: "5.4 Exercise 13"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q201.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 342 / book p. 328)"
rubric_files: []
references:
  - kind: figure
    label: "Figure Ex-13"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 342
    excerpt: "The electrical circuit in the accompanying figure is called a parallel LRC circuit; it contains a resistor with resistance $R$ ohms ($\\Omega$), an inductor with inductance $L$ henries (H), and a capacitor with capacitance $C$ farads (F). FIGURE Ex-13"
has_diagram: false
has_illegible: false
---

## Problem

13. The electrical circuit in the accompanying figure is called a parallel LRC circuit; it contains a resistor with resistance $R$ ohms ($\Omega$), an inductor with inductance $L$ henries (H), and a capacitor with capacitance $C$ farads (F). It is shown in electrical circuit analysis that at time $t$ the current $i_L$ through the inductor and the voltage $v_C$ across the capacitor are solutions of the system
$$\begin{bmatrix} i_L'(t) \\ v_C'(t) \end{bmatrix} = \begin{bmatrix} 0 & 1/L \\ -1/C & -1/(RC) \end{bmatrix}\begin{bmatrix} i_L(t) \\ v_C(t) \end{bmatrix}$$

a. Find the general solution of this system in the case where $R = 1$ ohm, $L = 1$ henry, and $C = 0.5$ farad.

b. Find $i_L(t)$ and $v_C(t)$ subject to the initial conditions $i_L(0) = 2$ amperes and $v_C(0) = 1$ volt.

c. What can you say about the current and voltage in part (b) over the "long term" (that is, as $t \to \infty$)?

## Hint

With the given values the coefficient matrix is $\begin{bmatrix} 0 & 1 \\ -2 & -2 \end{bmatrix}$, whose eigenvalues are the complex conjugates $-1 \pm i$. Write the real general solution from one eigenvector.

## Solution

With $R = 1$, $L = 1$, and $C = 0.5$ the system is $y' = Ay$ with
$$A = \begin{bmatrix} 0 & 1/L \\ -1/C & -1/(RC) \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -2 & -2 \end{bmatrix}.$$

The characteristic polynomial is
$$\det(A - \lambda I) = \lambda^2 + 2\lambda + 2,$$
whose roots are $\lambda = -1 \pm i$.

For $\lambda = -1 + i$, an eigenvector is
$$\begin{bmatrix} 1 \\ -1 + i \end{bmatrix} \qquad \text{because} \qquad (A - \lambda I)\begin{bmatrix} 1 \\ -1 + i \end{bmatrix} = 0.$$
Writing $e^{(-1+i)t} = e^{-t}(\cos t + i\sin t)$, the real and imaginary parts give the real solutions
$$e^{-t}\begin{bmatrix} \cos t \\ -\cos t - \sin t \end{bmatrix}, \qquad e^{-t}\begin{bmatrix} \sin t \\ \cos t - \sin t \end{bmatrix}.$$

a. The general solution is
$$\begin{bmatrix} i_L(t) \\ v_C(t) \end{bmatrix} = c_1 e^{-t}\begin{bmatrix} \cos t \\ -\cos t - \sin t \end{bmatrix} + c_2 e^{-t}\begin{bmatrix} \sin t \\ \cos t - \sin t \end{bmatrix}.$$

b. At $t = 0$:
$$i_L(0) = c_1 = 2, \qquad v_C(0) = -c_1 + c_2 = 1,$$
so $c_1 = 2$ and $c_2 = 3$. Hence
$$i_L(t) = e^{-t}(2\cos t + 3\sin t), \qquad v_C(t) = e^{-t}(\cos t - 5\sin t).$$

c. Both functions are $e^{-t}$ times a bounded oscillation, so
$$\lim_{t \to \infty} i_L(t) = 0, \qquad \lim_{t \to \infty} v_C(t) = 0.$$
The current and the voltage decay to zero, the circuit is damped.
