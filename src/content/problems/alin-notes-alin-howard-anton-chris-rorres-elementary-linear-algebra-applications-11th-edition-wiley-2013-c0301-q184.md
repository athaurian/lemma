---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q184.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 345 / book p. 331)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is vector line art with no TikZ source, so the diagram is a monochrome raster crop of the original page."
---

## Problem

The electrical circuit in the accompanying figure is called a parallel $LRC$ circuit; it contains a resistor with resistance $R$ ohms ($\Omega$), an inductor with inductance $L$ henries (H), and a capacitor with capacitance $C$ farads (F). It is shown in electrical circuit analysis that at time $t$ the current $i_L$ through the inductor and the voltage $v_C$ across the capacitor are solutions of the system

$$\begin{bmatrix} i_L'(t) \\ v_C'(t) \end{bmatrix} = \begin{bmatrix} 0 & 1/L \\ -1/C & -1/(RC) \end{bmatrix} \begin{bmatrix} i_L(t) \\ v_C(t) \end{bmatrix}$$

![Parallel LRC circuit with capacitor C on top, resistor R in the middle, inductor L at the bottom](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q184-fig1-fallback.png)

(a) Find the general solution of this system in the case where $R = 1$ ohm, $L = 1$ henry, and $C = 0.5$ farad.

(b) Find $i_L(t)$ and $v_C(t)$ subject to the initial conditions $i_L(0) = 2$ amperes and $v_C(0) = 1$ volt.

(c) What can you say about the current and voltage in part (b) over the "long term" (that is, as $t \to \infty$)?

## Hint

With $R=1$, $L=1$, $C=0.5$ the coefficient matrix is $\begin{bmatrix}0&1\\-2&-2\end{bmatrix}$. Find its complex eigenvalues, write the solution as $e^{\lambda t}$ times an eigenvector, and take real and imaginary parts.

## Solution

(a) For $R=1$, $L=1$, $C=0.5$ the system is $\mathbf{x}'=A\mathbf{x}$ with
$$A=\begin{bmatrix}0&1\\-2&-2\end{bmatrix}.$$
Its characteristic polynomial is
$$\det(\lambda I-A)=\det\begin{bmatrix}\lambda&-1\\2&\lambda+2\end{bmatrix}=\lambda(\lambda+2)+2=\lambda^2+2\lambda+2,$$
so the eigenvalues are $\lambda=-1\pm i$.

For $\lambda=-1+i$ an eigenvector satisfies $-2u_1+u_2=0$... let us solve $(\lambda I-A)\mathbf{u}=0$:
$$\begin{bmatrix}-1+i&-1\\2&1+i\end{bmatrix}\begin{bmatrix}u_1\\u_2\end{bmatrix}=\mathbf{0}.$$
The first row gives $u_2=(-1+i)u_1$, so take $\mathbf{u}=\begin{bmatrix}1\\-1+i\end{bmatrix}$.

A complex solution is $e^{(-1+i)t}\mathbf{u}$. Since
$$e^{(-1+i)t}\begin{bmatrix}1\\-1+i\end{bmatrix}=e^{-t}\begin{bmatrix}\cos t+i\sin t\\ (-\cos t-\sin t)+i(\cos t-\sin t)\end{bmatrix},$$
the real and imaginary parts give the real general solution
$$\begin{aligned} i_L(t)&=e^{-t}\left(c_1\cos t+c_2\sin t\right),\\ v_C(t)&=e^{-t}\left(c_1(-\cos t-\sin t)+c_2(\cos t-\sin t)\right).\end{aligned}$$

(b) The condition $i_L(0)=2$ gives $c_1=2$. The condition $v_C(0)=1$ gives $-c_1+c_2=1$, hence $c_2=3$. Therefore
$$\begin{aligned} i_L(t)&=e^{-t}\left(2\cos t+3\sin t\right),\\ v_C(t)&=e^{-t}\left(\cos t-5\sin t\right).\end{aligned}$$

(c) As $t\to\infty$ the factor $e^{-t}$ tends to $0$ while $\cos t$ and $\sin t$ stay bounded, so both the current and the voltage tend to $0$. The circuit is damped: the current oscillates while its amplitude decays to zero, and the capacitor discharges completely. This is consistent with both eigenvalues $-1\pm i$ having negative real part.