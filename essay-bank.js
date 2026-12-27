/*
 * 教材大题题库（证明 / 计算）
 * ------------------------------------------------------------
 * 与 questions.js 合并使用：按 6 本官方教材的章节组织，供复试证明/计算大题专项练习。
 *
 * 大题（type: "essay"）字段：
 * {
 *   id, subject, chapter, source, type: "essay", difficulty,
 *   question: 题干,
 *   hints:    [思路提示 1, 思路提示 2, ...]（练习时逐条点开）,
 *   steps:    [{ text: 关键步骤/评分点, points: 分值 }, ...]（自评时对照，按 20 分制标注）,
 *   answer:   参考答案（完整推导）,
 *   explanation: 备注 / 易错点（可选）
 * }
 * 加题：在对应科目区块里追加对象即可。公式用 String.raw`$...$`。
 *
 * 当前共 93 道新增大题：复变函数 18、微分几何 16、近世代数 17、
 * 常微分方程 12、计算方法 15、概率论与数理统计 15。
 * （另有 questions.js 中 6 道早期大题，合计大题 99 道、全库 153 道。）
 */
(function () {
  const list = [
    /* ======================= 复变函数（钟玉泉《复变函数论》第五版） ======================= */
    {
      id: "cv-e01",
      subject: "复变函数",
      chapter: "第一章 复数与复变函数",
      source: "钟玉泉《复变函数论》第五版 第一章习题(一)5",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $z_1,z_2,z_3$ 满足 $z_1+z_2+z_3=0$ 且 $|z_1|=|z_2|=|z_3|=1$，证明 $z_1,z_2,z_3$ 是内接于单位圆周 $|z|=1$ 的正三角形的三个顶点。`,
      hints: [
        String.raw`由 $z_3=-(z_1+z_2)$ 及 $|z_3|=1$，对 $|z_1+z_2|^2=1$ 用 $|z|^2=z\bar z$ 展开，求 $\operatorname{Re}(z_1\bar z_2)$。`,
        String.raw`轮换下标可得 $\operatorname{Re}(z_2\bar z_3)=\operatorname{Re}(z_3\bar z_1)=-\frac12$，再算三边长度 $|z_j-z_k|$。`,
        String.raw`几何视角：三角形的重心与外心（原点）重合，则它必为正三角形。`,
      ],
      steps: [
        { text: String.raw`由 $z_3=-(z_1+z_2)$ 且 $|z_3|=1$ 得 $|z_1+z_2|^2=1$`, points: 5 },
        { text: String.raw`展开得 $\operatorname{Re}(z_1\bar z_2)=-\frac12$，同理 $\operatorname{Re}(z_2\bar z_3)=\operatorname{Re}(z_3\bar z_1)=-\frac12$`, points: 6 },
        { text: String.raw`计算 $|z_1-z_2|^2=2-2\operatorname{Re}(z_1\bar z_2)=3$，同理 $|z_2-z_3|=|z_3-z_1|=\sqrt3$`, points: 6 },
        { text: String.raw`三点都在单位圆上且两两距离相等，故为正三角形顶点`, points: 3 },
      ],
      answer: String.raw`由 $z_1+z_2+z_3=0$ 得 $z_3=-(z_1+z_2)$，两边取模的平方：
$$1=|z_3|^2=|z_1+z_2|^2=|z_1|^2+|z_2|^2+2\operatorname{Re}(z_1\overline{z_2})=2+2\operatorname{Re}(z_1\overline{z_2}),$$
故 $\operatorname{Re}(z_1\overline{z_2})=-\frac12$。轮换下标同理得 $\operatorname{Re}(z_2\overline{z_3})=\operatorname{Re}(z_3\overline{z_1})=-\frac12$。于是
$$|z_1-z_2|^2=|z_1|^2+|z_2|^2-2\operatorname{Re}(z_1\overline{z_2})=2+1=3,$$
同理 $|z_2-z_3|=|z_3-z_1|=\sqrt3$。因此三点都在单位圆周上，且两两距离相等（必互不相同），即它们是内接于单位圆的正三角形的顶点。`,
      explanation: String.raw`“模为 1”的条件常用 $|z|^2=z\bar z$ 化为实部条件；几何上，重心与外心重合的三角形必为正三角形。`,
    },
    {
      id: "cv-e02",
      subject: "复变函数",
      chapter: "第一章 复数与复变函数",
      source: "钟玉泉《复变函数论》第五版 第一章习题(二)11",
      type: "essay",
      difficulty: 3,
      question: String.raw`证明方程 $\left|\dfrac{z-z_1}{z-z_2}\right|=k$（$0<k\neq1$，$z_1\neq z_2$）表示 $z$ 平面上的一个圆周，并求其圆心 $z_0$ 与半径 $\rho$：$$z_0=\frac{z_1-k^2z_2}{1-k^2},\qquad \rho=\frac{k|z_1-z_2|}{|1-k^2|}.$$`,
      hints: [
        String.raw`去分母写成 $|z-z_1|^2=k^2|z-z_2|^2$，再用 $|z-a|^2=|z|^2-2\operatorname{Re}(z\bar a)+|a|^2$ 展开。`,
        String.raw`除以 $1-k^2$ 后对 $|z|^2-2\operatorname{Re}(z\bar z_0)$ 配方为 $|z-z_0|^2=\rho^2$，其中 $\rho^2$ 由常数项算出。`,
      ],
      steps: [
        { text: String.raw`平方去分母，并用 $|z-a|^2$ 公式展开`, points: 5 },
        { text: String.raw`整理为 $(1-k^2)|z|^2-2\operatorname{Re}\bigl(z(\bar z_1-k^2\bar z_2)\bigr)+|z_1|^2-k^2|z_2|^2=0$`, points: 6 },
        { text: String.raw`除以 $1-k^2$ 配方，读出圆心 $z_0=\frac{z_1-k^2z_2}{1-k^2}$`, points: 4 },
        { text: String.raw`化简常数项得 $\rho^2=\frac{k^2|z_1-z_2|^2}{(1-k^2)^2}$，开方得半径`, points: 5 },
      ],
      answer: String.raw`由 $\left|\frac{z-z_1}{z-z_2}\right|=k$ 得 $|z-z_1|^2=k^2|z-z_2|^2$。利用 $|z-a|^2=|z|^2-2\operatorname{Re}(z\bar a)+|a|^2$ 展开并整理：
$$(1-k^2)|z|^2-2\operatorname{Re}\bigl(z(\bar z_1-k^2\bar z_2)\bigr)+|z_1|^2-k^2|z_2|^2=0.$$
因为 $k\neq1$，两边除以 $1-k^2$，记 $z_0=\frac{z_1-k^2z_2}{1-k^2}$，配方得
$$|z|^2-2\operatorname{Re}(z\bar z_0)=-\frac{|z_1|^2-k^2|z_2|^2}{1-k^2},$$
$$|z-z_0|^2=\frac{|z_1-k^2z_2|^2}{(1-k^2)^2}-\frac{|z_1|^2-k^2|z_2|^2}{1-k^2}=\frac{k^2\bigl(|z_1|^2+|z_2|^2-2\operatorname{Re}(z_1\bar z_2)\bigr)}{(1-k^2)^2}=\frac{k^2|z_1-z_2|^2}{(1-k^2)^2}.$$
所以原方程表示以 $z_0=\frac{z_1-k^2z_2}{1-k^2}$ 为圆心、$\rho=\frac{k|z_1-z_2|}{|1-k^2|}$ 为半径的圆周（阿波罗尼斯圆）。`,
      explanation: String.raw`$k=1$ 时方程退化为线段 $z_1z_2$ 的垂直平分线；$k\neq1$ 且 $k>0$ 时为圆。`,
    },
    {
      id: "cv-e03",
      subject: "复变函数",
      chapter: "第二章 解析函数",
      source: "钟玉泉《复变函数论》第五版 第二章习题(一)5(2)",
      type: "essay",
      difficulty: 2,
      question: String.raw`讨论函数 $f(z)=x^2+\mathrm{i}y^2$（$z=x+\mathrm{i}y$）在复平面上的可微性与解析性。`,
      hints: [
        String.raw`写 $u=x^2,\ v=y^2$，先求四个偏导数，再代入柯西-黎曼方程 $u_x=v_y,\ u_y=-v_x$。`,
        String.raw`C-R 方程只在一条直线上成立，而直线不含任何圆盘——“一点可微”与“在该点解析”是两回事。`,
      ],
      steps: [
        { text: String.raw`求偏导：$u_x=2x,\ u_y=0,\ v_x=0,\ v_y=2y$，并指出它们处处连续`, points: 4 },
        { text: String.raw`解 C-R 方程得 $x=y$，即只在直线 $y=x$ 上满足`, points: 6 },
        { text: String.raw`由可微判别法：只在 $y=x$ 上的点可微，且 $f'(z)=u_x+\mathrm{i}v_x=2x$`, points: 4 },
        { text: String.raw`直线内部为空，任一点的邻域内都有不可微点，故 $f$ 处处不解析`, points: 6 },
      ],
      answer: String.raw`令 $u=x^2,\ v=y^2$，则 $u_x=2x,\ u_y=0,\ v_x=0,\ v_y=2y$，四个偏导数处处连续。C-R 方程为 $2x=2y,\ 0=-0$，即只在直线 $y=x$ 上成立。因此 $f$ 只在直线 $y=x$ 上的点可微，且 $f'(z)=u_x+\mathrm{i}v_x=2x$（其中 $z=x+\mathrm{i}x$）。但在任一点的任意邻域内都有不在该直线上的点，在这些点 $f$ 不可微，所以 $f(z)=x^2+\mathrm{i}y^2$ 在复平面上处处不解析。`,
      explanation: String.raw`可微只需“一点处 C-R 成立 + 偏导连续”；解析要求“在该点的某个邻域内处处可微”。`,
    },
    {
      id: "cv-e04",
      subject: "复变函数",
      chapter: "第二章 解析函数",
      source: "钟玉泉《复变函数论》第五版 第二章习题(一)6(4)",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $f(z)=u+\mathrm{i}v$ 在区域 $D$ 内解析，且 $|f(z)|$ 在 $D$ 内为常数，证明 $f(z)$ 在 $D$ 内为常数。`,
      hints: [
        String.raw`记 $u^2+v^2=C$。若 $C=0$ 则 $f\equiv0$；下面设 $C>0$。`,
        String.raw`对 $u^2+v^2=C$ 分别关于 $x,y$ 求偏导，再用 C-R 方程 $u_x=v_y,\ u_y=-v_x$ 化成关于 $u_x,v_x$ 的齐次线性方程组，算系数行列式。`,
      ],
      steps: [
        { text: String.raw`讨论 $C=0$ 情形；$C>0$ 时对 $u^2+v^2=C$ 分别关于 $x,y$ 求偏导`, points: 4 },
        { text: String.raw`用 C-R 方程化简得 $\begin{cases}u\,u_x+v\,v_x=0,\\ v\,u_x-u\,v_x=0\end{cases}$`, points: 6 },
        { text: String.raw`系数行列式为 $-u^2-v^2=-C\neq0$，故 $u_x=v_x=0$`, points: 6 },
        { text: String.raw`于是 $f'(z)=u_x+\mathrm{i}v_x\equiv0$，$f$ 在区域 $D$ 内为常数`, points: 4 },
      ],
      answer: String.raw`设 $|f(z)|\equiv\sqrt C$（$C\ge0$），则 $u^2+v^2=C$。若 $C=0$，则 $u=v=0$，$f\equiv0$。若 $C>0$，分别对 $x,y$ 求偏导得
$$u\,u_x+v\,v_x=0,\qquad u\,u_y+v\,v_y=0.$$
由 C-R 方程 $u_x=v_y,\ v_x=-u_y$，第二式化为 $v\,u_x-u\,v_x=0$。于是 $(u_x,v_x)$ 满足齐次线性方程组
$$\begin{cases}u\,u_x+v\,v_x=0,\\ v\,u_x-u\,v_x=0,\end{cases}$$
其系数行列式为 $-u^2-v^2=-C\neq0$，故 $u_x=v_x=0$，从而 $f'(z)=u_x+\mathrm{i}v_x\equiv0$。在连通区域 $D$ 内导数恒为零的解析函数为常数，所以 $f$ 在 $D$ 内为常数。`,
      explanation: String.raw`另一常用证法：$f$ 解析且 $f\neq0$ 时，$\bar f=|f|^2/f$ 也解析，而 $\bar f$ 解析迫使 $f'=0$；或用最大模原理证明。`,
    },
    {
      id: "cv-e05",
      subject: "复变函数",
      chapter: "第二章 解析函数",
      source: "钟玉泉《复变函数论》第五版 第二章习题(一)11(2)",
      type: "essay",
      difficulty: 1,
      question: String.raw`求 $(2\mathrm{i})^{\mathrm{i}}$ 的全部值及其主值。`,
      hints: [
        String.raw`一般幂的定义：$a^b=\mathrm{e}^{b\operatorname{Ln}a}$，其中 $\operatorname{Ln}a=\ln|a|+\mathrm{i}(\arg a+2k\pi)$。`,
        String.raw`先写出 $\operatorname{Ln}(2\mathrm{i})=\ln2+\mathrm{i}\left(\frac\pi2+2k\pi\right)$，代入后把 $\mathrm{e}^{\mathrm{i}\operatorname{Ln}(2\mathrm{i})}$ 的实部、虚部分开。`,
      ],
      steps: [
        { text: String.raw`写出 $\operatorname{Ln}(2\mathrm{i})=\ln2+\mathrm{i}\left(\frac\pi2+2k\pi\right)\ (k\in\mathbb{Z})$`, points: 6 },
        { text: String.raw`代入定义得 $(2\mathrm{i})^{\mathrm{i}}=\mathrm{e}^{\mathrm{i}\operatorname{Ln}(2\mathrm{i})}=\mathrm{e}^{-\left(\frac\pi2+2k\pi\right)}\mathrm{e}^{\mathrm{i}\ln2}$`, points: 8 },
        { text: String.raw`写成三角形式，取 $k=0$ 得主值 $\mathrm{e}^{-\pi/2}(\cos\ln2+\mathrm{i}\sin\ln2)$`, points: 6 },
      ],
      answer: String.raw`由定义 $(2\mathrm{i})^{\mathrm{i}}=\mathrm{e}^{\mathrm{i}\operatorname{Ln}(2\mathrm{i})}$，而 $\operatorname{Ln}(2\mathrm{i})=\ln2+\mathrm{i}\left(\frac\pi2+2k\pi\right)\ (k\in\mathbb{Z})$。所以
$$(2\mathrm{i})^{\mathrm{i}}=\mathrm{e}^{\mathrm{i}\ln2-\left(\frac\pi2+2k\pi\right)}=\mathrm{e}^{-\left(2k+\frac12\right)\pi}\bigl(\cos\ln2+\mathrm{i}\sin\ln2\bigr),\qquad k\in\mathbb{Z}.$$
取主值 $k=0$：$(2\mathrm{i})^{\mathrm{i}}$ 的主值为 $\mathrm{e}^{-\pi/2}(\cos\ln2+\mathrm{i}\sin\ln2)$。`,
      explanation: String.raw`注意 $\operatorname{Ln}$ 是多值的；各值的模随 $k$ 变化，但辐角都是 $\ln2$。`,
    },
    {
      id: "cv-e06",
      subject: "复变函数",
      chapter: "第三章 复变函数的积分",
      source: "钟玉泉《复变函数论》第五版 第三章习题(一)11",
      type: "essay",
      difficulty: 2,
      question: String.raw`计算积分 $\displaystyle\int_C\frac{\mathrm{e}^z}{z}\,\mathrm{d}z$（$C:|z|=1$，取正向），并由此证明 $$\int_0^\pi \mathrm{e}^{\cos\theta}\cos(\sin\theta)\,\mathrm{d}\theta=\pi.$$`,
      hints: [
        String.raw`被积函数在 $|z|\le1$ 上除 $z=0$ 外解析，用柯西积分公式（或留数定理），取 $f(z)=\mathrm{e}^z$，$z_0=0$。`,
        String.raw`令 $z=\mathrm{e}^{\mathrm{i}\theta}$ 代入积分，分离实部与虚部；被积函数的虚部关于 $\theta=\pi$ 对称，可把 $[0,2\pi]$ 上的积分折半。`,
      ],
      steps: [
        { text: String.raw`由柯西积分公式得 $\int_C\frac{\mathrm{e}^z}{z}\mathrm{d}z=2\pi\mathrm{i}\,\mathrm{e}^0=2\pi\mathrm{i}$`, points: 6 },
        { text: String.raw`令 $z=\mathrm{e}^{\mathrm{i}\theta}$，化为 $\int_0^{2\pi}\mathrm{i}\,\mathrm{e}^{\cos\theta}\bigl(\cos(\sin\theta)+\mathrm{i}\sin(\sin\theta)\bigr)\mathrm{d}\theta$`, points: 8 },
        { text: String.raw`比较虚部得 $\int_0^{2\pi}\mathrm{e}^{\cos\theta}\cos(\sin\theta)\,\mathrm{d}\theta=2\pi$`, points: 3 },
        { text: String.raw`利用被积函数关于 $\theta=\pi$ 的对称性，折半得 $\int_0^\pi\cdots=\pi$`, points: 3 },
      ],
      answer: String.raw`由柯西积分公式，$\int_C\frac{\mathrm{e}^z}{z}\,\mathrm{d}z=2\pi\mathrm{i}\,\mathrm{e}^0=2\pi\mathrm{i}$。另一方面，令 $z=\mathrm{e}^{\mathrm{i}\theta}\ (0\le\theta\le2\pi)$，则 $\mathrm{d}z=\mathrm{i}\mathrm{e}^{\mathrm{i}\theta}\mathrm{d}\theta$，
$$\int_C\frac{\mathrm{e}^z}{z}\,\mathrm{d}z=\int_0^{2\pi}\mathrm{i}\,\mathrm{e}^{\mathrm{e}^{\mathrm{i}\theta}}\,\mathrm{d}\theta=\int_0^{2\pi}\mathrm{i}\,\mathrm{e}^{\cos\theta}\bigl(\cos(\sin\theta)+\mathrm{i}\sin(\sin\theta)\bigr)\mathrm{d}\theta.$$
比较虚部得 $\int_0^{2\pi}\mathrm{e}^{\cos\theta}\cos(\sin\theta)\,\mathrm{d}\theta=2\pi$。由于 $g(\theta)=\mathrm{e}^{\cos\theta}\cos(\sin\theta)$ 满足 $g(2\pi-\theta)=g(\theta)$，故 $\int_0^{2\pi}g(\theta)\,\mathrm{d}\theta=2\int_0^\pi g(\theta)\,\mathrm{d}\theta$，从而
$$\int_0^\pi \mathrm{e}^{\cos\theta}\cos(\sin\theta)\,\mathrm{d}\theta=\pi.$$`,
      explanation: String.raw`实积分的参数化技巧：单位圆上 $z=\mathrm{e}^{\mathrm{i}\theta}$ 时 $\mathrm{d}z/z=\mathrm{i}\,\mathrm{d}\theta$。`,
    },
    {
      id: "cv-e07",
      subject: "复变函数",
      chapter: "第三章 复变函数的积分",
      source: "钟玉泉《复变函数论》第五版 第三章习题(一)16(1)",
      type: "essay",
      difficulty: 2,
      question: String.raw`已知解析函数 $f(z)=u+\mathrm{i}v$ 的实部 $u=x^2+xy-y^2$，且 $f(\mathrm{i})=-1+\mathrm{i}$，求 $f(z)$（用 $z$ 表示）。`,
      hints: [
        String.raw`由 C-R 方程 $v_y=u_x$ 对 $y$ 积分得 $v$（含未知函数 $\varphi(x)$），再用 $v_x=-u_y$ 求出 $\varphi(x)$。`,
        String.raw`得到 $v$ 后，用 $f'(z)=u_x+\mathrm{i}v_x$ 把导数写成 $z$ 的函数再积分；也可用 $f(\mathrm{i})=-1+\mathrm{i}$ 直接定常数。`,
      ],
      steps: [
        { text: String.raw`由 $v_y=u_x=2x+y$ 积分得 $v=2xy+\frac12y^2+\varphi(x)$`, points: 5 },
        { text: String.raw`由 $v_x=-u_y$ 得 $2y+\varphi'(x)=-(x-2y)$，解得 $\varphi(x)=-\frac12x^2+C$`, points: 6 },
        { text: String.raw`由 $f'(z)=u_x+\mathrm{i}v_x=(2x+y)+\mathrm{i}(2y-x)=(2-\mathrm{i})z$，积分得 $f(z)=\left(1-\frac{\mathrm{i}}{2}\right)z^2+C'$`, points: 5 },
        { text: String.raw`代入 $f(\mathrm{i})=-1+\mathrm{i}$ 得 $C'=\frac{\mathrm{i}}{2}$，写出 $f(z)=\left(1-\frac{\mathrm{i}}{2}\right)z^2+\frac{\mathrm{i}}{2}$`, points: 4 },
      ],
      answer: String.raw`由 $u=x^2+xy-y^2$ 得 $u_x=2x+y,\ u_y=x-2y$。由 $v_y=u_x=2x+y$ 对 $y$ 积分得 $v=2xy+\frac12y^2+\varphi(x)$；再由 $v_x=-u_y$ 得 $2y+\varphi'(x)=-(x-2y)$，即 $\varphi'(x)=-x$，故 $\varphi(x)=-\frac12x^2+C$。于是
$$f'(z)=u_x+\mathrm{i}v_x=(2x+y)+\mathrm{i}(2y-x)=(2-\mathrm{i})(x+\mathrm{i}y)=(2-\mathrm{i})z,$$
积分得 $f(z)=\left(1-\frac{\mathrm{i}}{2}\right)z^2+C'$。由 $f(\mathrm{i})=-1+\mathrm{i}$：$\left(1-\frac{\mathrm{i}}{2}\right)(-1)+C'=-1+\mathrm{i}$，得 $C'=\frac{\mathrm{i}}{2}$。故
$$f(z)=\left(1-\frac{\mathrm{i}}{2}\right)z^2+\frac{\mathrm{i}}{2}.$$`,
      explanation: String.raw`也可先拼出 $f=u+\mathrm{i}v$ 再化简为 $z$ 的表达式，结果一致。`,
    },
    {
      id: "cv-e08",
      subject: "复变函数",
      chapter: "第四章 解析函数的幂级数表示法",
      source: "钟玉泉《复变函数论》第五版 第四章习题(一)7(3)",
      type: "essay",
      difficulty: 2,
      question: String.raw`将 $f(z)=\dfrac{z}{z^2-2z+5}$ 按 $z-1$ 的幂展开成幂级数，并指明收敛范围。`,
      hints: [
        String.raw`令 $w=z-1$，分母化为 $w^2+4$，分子化为 $w+1$。`,
        String.raw`提出 $\frac14$ 后用 $\frac{1}{1-t}=\sum_{n=0}^\infty t^n$（$|t|<1$），其中 $t=-\frac{w^2}{4}$；收敛范围也可由奇点 $z=1\pm2\mathrm{i}$ 到中心的距离判断。`,
      ],
      steps: [
        { text: String.raw`代换 $w=z-1$ 得 $f=\frac{w+1}{w^2+4}$`, points: 4 },
        { text: String.raw`化为 $\frac14(w+1)\sum_{n=0}^\infty(-1)^n\frac{w^{2n}}{4^n}$，并写出条件 $|w|<2$`, points: 8 },
        { text: String.raw`拆成两项并还原 $z-1$`, points: 5 },
        { text: String.raw`指出奇点 $1\pm2\mathrm{i}$ 到中心 $1$ 的距离为 $2$，故收敛半径为 $2$`, points: 3 },
      ],
      answer: String.raw`令 $w=z-1$，则 $z=w+1$，$z^2-2z+5=(z-1)^2+4=w^2+4$，于是
$$f(z)=\frac{w+1}{w^2+4}=\frac14(w+1)\cdot\frac{1}{1+\frac{w^2}{4}}=\frac14(w+1)\sum_{n=0}^{\infty}(-1)^n\frac{w^{2n}}{4^n},\qquad |w|<2.$$
即
$$f(z)=\sum_{n=0}^{\infty}(-1)^n\frac{(z-1)^{2n}}{4^{n+1}}+\sum_{n=0}^{\infty}(-1)^n\frac{(z-1)^{2n+1}}{4^{n+1}},\qquad |z-1|<2.$$
函数在 $z=1\pm2\mathrm{i}$ 处有奇点，它们到展开中心 $1$ 的距离都是 $2$，故收敛半径为 $2$，收敛范围是 $|z-1|<2$。`,
      explanation: String.raw`按 $z-z_0$ 展开时，收敛半径等于 $z_0$ 到最近奇点的距离。`,
    },
    {
      id: "cv-e09",
      subject: "复变函数",
      chapter: "第四章 解析函数的幂级数表示法",
      source: "钟玉泉《复变函数论》第五版 第四章习题(一)8(2)",
      type: "essay",
      difficulty: 2,
      question: String.raw`指出 $z=0$ 是函数 $f(z)=6\sin z^3+z^3(z^6-6)$ 的几阶零点。`,
      hints: [
        String.raw`把 $\sin z^3$ 展成 $z^3$ 的幂级数：$\sin w=w-\frac{w^3}{3!}+\frac{w^5}{5!}-\cdots$。`,
        String.raw`逐项比较 $z^3,\ z^9,\ z^{15}$ 的系数，找第一个不为零的项。`,
      ],
      steps: [
        { text: String.raw`展开 $6\sin z^3=6z^3-z^9+\frac{1}{20}z^{15}-\cdots$`, points: 7 },
        { text: String.raw`展开 $z^3(z^6-6)=z^9-6z^3$`, points: 5 },
        { text: String.raw`相加消去 $z^3$ 与 $z^9$ 项，最低次项为 $\frac{1}{20}z^{15}$`, points: 5 },
        { text: String.raw`由零点阶的定义得 $z=0$ 为 $15$ 阶零点`, points: 3 },
      ],
      answer: String.raw`在 $z=0$ 的邻域内
$$6\sin z^3=6\left(z^3-\frac{z^9}{3!}+\frac{z^{15}}{5!}-\cdots\right)=6z^3-z^9+\frac{1}{20}z^{15}-\cdots,$$
$$z^3(z^6-6)=z^9-6z^3.$$
两式相加得 $f(z)=\frac{1}{20}z^{15}+\cdots$（$z^{15}$ 的系数为 $\frac{1}{20}\neq0$），故 $z=0$ 是 $f(z)$ 的 $15$ 阶零点。`,
      explanation: String.raw`判断零点阶：把函数在 $z_0$ 处展开为泰勒级数，第一个系数不为零的项的次数就是零点阶数。`,
    },
    {
      id: "cv-e10",
      subject: "复变函数",
      chapter: "第五章 洛朗展式与孤立奇点",
      source: "钟玉泉《复变函数论》第五版 第五章 例5.1（圆环内洛朗展式）",
      type: "essay",
      difficulty: 3,
      question: String.raw`将 $f(z)=\dfrac{1}{(z-1)(z-2)}$ 分别在下列圆环内展开为洛朗级数：(1) $0<|z|<1$；(2) $1<|z|<2$；(3) $2<|z|<+\infty$。`,
      hints: [
        String.raw`先做部分分式：$f(z)=\frac{1}{z-2}-\frac{1}{z-1}$。`,
        String.raw`三个圆环都按 $|t|<1$ 的要求变形：$|z|<1$ 或 $|z|<2$ 时把 $\frac{1}{z-a}$ 写成 $-\frac1a\cdot\frac{1}{1-\frac za}$；$|z|>a$ 时写成 $\frac1z\cdot\frac{1}{1-\frac az}$。`,
      ],
      steps: [
        { text: String.raw`部分分式分解 $f(z)=\frac{1}{z-2}-\frac{1}{z-1}$`, points: 3 },
        { text: String.raw`(1) $0<|z|<1$：两项都按 $|z|<1$ 展开，得 $\sum_{n=0}^\infty\left(1-\frac{1}{2^{n+1}}\right)z^n$`, points: 5 },
        { text: String.raw`(2) $1<|z|<2$：$\frac{1}{z-2}$ 按 $|z|<2$ 展开，$\frac{1}{z-1}$ 按 $|z|>1$ 展开`, points: 6 },
        { text: String.raw`(3) $2<|z|<+\infty$：两项都按 $|z|>2$ 展开，得 $\sum_{n=1}^\infty(2^{n-1}-1)z^{-n}$`, points: 6 },
      ],
      answer: String.raw`部分分式分解：
$$f(z)=\frac{1}{z-2}-\frac{1}{z-1}.$$
(1) $0<|z|<1$ 时，$\frac{1}{z-2}=-\frac12\cdot\frac{1}{1-\frac z2}$，$\frac{1}{z-1}=-\frac{1}{1-z}$，故
$$f(z)=-\frac12\sum_{n=0}^{\infty}\frac{z^n}{2^n}+\sum_{n=0}^{\infty}z^n=\sum_{n=0}^{\infty}\left(1-\frac{1}{2^{n+1}}\right)z^n.$$
(2) $1<|z|<2$ 时，$\frac{1}{z-2}=-\frac12\cdot\frac{1}{1-\frac z2}=-\sum_{n=0}^{\infty}\frac{z^n}{2^{n+1}}$，$\frac{1}{z-1}=\frac1z\cdot\frac{1}{1-\frac1z}=\sum_{n=1}^{\infty}z^{-n}$，故
$$f(z)=-\sum_{n=0}^{\infty}\frac{z^n}{2^{n+1}}-\sum_{n=1}^{\infty}z^{-n}.$$
(3) $2<|z|<+\infty$ 时，$\frac{1}{z-2}=\frac1z\cdot\frac{1}{1-\frac2z}=\sum_{n=1}^{\infty}2^{n-1}z^{-n}$，$\frac{1}{z-1}=\sum_{n=1}^{\infty}z^{-n}$，故
$$f(z)=\sum_{n=1}^{\infty}\left(2^{n-1}-1\right)z^{-n}.$$`,
      explanation: String.raw`同一个函数在不同圆环内的洛朗展式不同；每一步都要保证 $\frac{1}{1-t}$ 中的 $|t|<1$，并写明成立范围。`,
    },
    {
      id: "cv-e11",
      subject: "复变函数",
      chapter: "第五章 洛朗展式与孤立奇点",
      source: "钟玉泉《复变函数论》第五版 第五章习题(一)4(1)",
      type: "essay",
      difficulty: 2,
      question: String.raw`求 $f(z)=\dfrac{z-1}{z(z^2+4)^2}$ 的所有奇点（包括无穷远点），并指出其类型；对极点要指出阶数。`,
      hints: [
        String.raw`有限奇点是分母的零点 $z=0$ 与 $z=\pm2\mathrm{i}$：看分子在该点是否为零，以及分母零点的重数。`,
        String.raw`无穷远点：令 $w=1/z$，考察 $f(1/w)$ 在 $w=0$ 处的性质（解析？极点？本性奇点？零点阶数？）。`,
      ],
      steps: [
        { text: String.raw`分解分母，判断 $z=0$ 为一阶极点`, points: 5 },
        { text: String.raw`判断 $z=\pm2\mathrm{i}$ 均为二阶极点`, points: 5 },
        { text: String.raw`令 $w=1/z$，得 $f(1/w)=\frac{w^4(1-w)}{(1+4w^2)^2}$，$w=0$ 为其四阶零点`, points: 6 },
        { text: String.raw`故 $z=\infty$ 为可去奇点，且是 $f$ 的四阶零点，$f(\infty)=0$`, points: 4 },
      ],
      answer: String.raw`$f(z)=\frac{z-1}{z(z-2\mathrm{i})^2(z+2\mathrm{i})^2}$。$z=0$ 处分子 $z-1\neq0$，分母含单因子 $z$，故 $z=0$ 是一阶极点；$z=\pm2\mathrm{i}$ 处分子 $\pm2\mathrm{i}-1\neq0$，分母含因子 $(z\mp2\mathrm{i})^2$，故 $z=\pm2\mathrm{i}$ 都是二阶极点。
令 $w=1/z$，
$$f\!\left(\frac1w\right)=\frac{\frac1w-1}{\frac1w\left(\frac1{w^2}+4\right)^2}=\frac{w^4(1-w)}{(1+4w^2)^2},$$
它在 $w=0$ 处解析且以 $w=0$ 为四阶零点，故 $z=\infty$ 是 $f$ 的可去奇点，并且是 $f$ 的四阶零点（$f(\infty)=0$）。`,
      explanation: String.raw`$w=0$ 是 $f(1/w)$ 的 $k$ 阶零点 $\Leftrightarrow$ $z=\infty$ 是 $f$ 的 $k$ 阶零点（可去奇点）。`,
    },
    {
      id: "cv-e12",
      subject: "复变函数",
      chapter: "第六章 留数理论及其应用",
      source: "钟玉泉《复变函数论》第五版 第六章 §2 例6.7 型（三角函数有理式积分）",
      type: "essay",
      difficulty: 2,
      question: String.raw`利用留数计算积分 $I=\displaystyle\int_0^{2\pi}\frac{\mathrm{d}\theta}{5+4\cos\theta}$。`,
      hints: [
        String.raw`令 $z=\mathrm{e}^{\mathrm{i}\theta}$，则 $\cos\theta=\frac12(z+z^{-1})$，$\mathrm{d}\theta=\frac{\mathrm{d}z}{\mathrm{i}z}$，积分化为单位圆上的复积分。`,
        String.raw`分母化为 $\mathrm{i}(2z+1)(z+2)$，只需找 $|z|<1$ 内的极点 $z=-\frac12$，用留数定理。`,
      ],
      steps: [
        { text: String.raw`换元 $z=\mathrm{e}^{\mathrm{i}\theta}$ 化为 $\oint_{|z|=1}\frac{\mathrm{d}z}{\mathrm{i}(2z^2+5z+2)}$`, points: 6 },
        { text: String.raw`分解 $2z^2+5z+2=(2z+1)(z+2)$，指出单位圆内只有一阶极点 $z=-\frac12$`, points: 5 },
        { text: String.raw`计算留数 $\operatorname{Res}\left(\frac{1}{\mathrm{i}(2z+1)(z+2)},-\frac12\right)=\frac{1}{3\mathrm{i}}$`, points: 4 },
        { text: String.raw`由留数定理得 $I=2\pi\mathrm{i}\cdot\frac{1}{3\mathrm{i}}=\frac{2\pi}{3}$`, points: 5 },
      ],
      answer: String.raw`令 $z=\mathrm{e}^{\mathrm{i}\theta}$，则 $\cos\theta=\frac12(z+z^{-1})$，$\mathrm{d}\theta=\frac{\mathrm{d}z}{\mathrm{i}z}$，于是
$$I=\oint_{|z|=1}\frac{1}{5+2(z+z^{-1})}\cdot\frac{\mathrm{d}z}{\mathrm{i}z}=\oint_{|z|=1}\frac{\mathrm{d}z}{\mathrm{i}(2z^2+5z+2)}=\oint_{|z|=1}\frac{\mathrm{d}z}{\mathrm{i}(2z+1)(z+2)}.$$
被积函数在 $|z|<1$ 内只有一阶极点 $z=-\frac12$，
$$\operatorname{Res}\left(\frac{1}{\mathrm{i}(2z+1)(z+2)},-\frac12\right)=\frac{1}{\mathrm{i}\cdot2\cdot\left(-\frac12+2\right)}=\frac{1}{3\mathrm{i}}.$$
由留数定理 $I=2\pi\mathrm{i}\cdot\frac{1}{3\mathrm{i}}=\frac{2\pi}{3}$。`,
      explanation: String.raw`$\int_0^{2\pi}R(\cos\theta,\sin\theta)\,\mathrm{d}\theta$ 型积分的标准换元都是 $z=\mathrm{e}^{\mathrm{i}\theta}$，注意 $\mathrm{d}z=\mathrm{i}z\,\mathrm{d}\theta$。`,
    },
    {
      id: "cv-e13",
      subject: "复变函数",
      chapter: "第六章 留数理论及其应用",
      source: "钟玉泉《复变函数论》第五版 第六章 §2 例6.13 型（无穷区间上三角型积分）",
      type: "essay",
      difficulty: 2,
      question: String.raw`利用留数计算积分 $I=\displaystyle\int_{-\infty}^{+\infty}\frac{\cos x}{x^2+1}\,\mathrm{d}x$。`,
      hints: [
        String.raw`把 $\cos x$ 换成 $\mathrm{e}^{\mathrm{i}x}$ 的实部，考虑 $f(z)=\frac{\mathrm{e}^{\mathrm{i}z}}{z^2+1}$，取上半平面半圆围道。`,
        String.raw`$f$ 在上半平面只有一阶极点 $z=\mathrm{i}$；大圆弧上用若尔当引理（或利用 $|\mathrm{e}^{\mathrm{i}z}|=\mathrm{e}^{-y}$）说明积分趋于 $0$。`,
      ],
      steps: [
        { text: String.raw`取 $f(z)=\frac{\mathrm{e}^{\mathrm{i}z}}{z^2+1}$ 与上半平面半圆围道，说明 $I=\operatorname{Re}\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x$`, points: 4 },
        { text: String.raw`求出 $z=\mathrm{i}$ 处留数 $\operatorname{Res}(f,\mathrm{i})=\frac{\mathrm{e}^{-1}}{2\mathrm{i}}$`, points: 6 },
        { text: String.raw`由留数定理得 $\int_{-R}^{R}f(x)\,\mathrm{d}x+\int_{C_R}f(z)\,\mathrm{d}z=2\pi\mathrm{i}\cdot\frac{\mathrm{e}^{-1}}{2\mathrm{i}}=\frac{\pi}{\mathrm{e}}$`, points: 5 },
        { text: String.raw`说明 $\int_{C_R}f(z)\,\mathrm{d}z\to0$，取极限并取实部得 $I=\frac{\pi}{\mathrm{e}}$`, points: 5 },
      ],
      answer: String.raw`考虑 $f(z)=\frac{\mathrm{e}^{\mathrm{i}z}}{z^2+1}$ 与围道：实轴段 $[-R,R]$ 加上半圆弧 $C_R:\ z=R\mathrm{e}^{\mathrm{i}\theta}\ (0\le\theta\le\pi)$。$f$ 在上半平面只有一阶极点 $z=\mathrm{i}$，
$$\operatorname{Res}(f,\mathrm{i})=\lim_{z\to\mathrm{i}}\frac{\mathrm{e}^{\mathrm{i}z}}{z+\mathrm{i}}=\frac{\mathrm{e}^{-1}}{2\mathrm{i}}.$$
由留数定理
$$\int_{-R}^{R}\frac{\mathrm{e}^{\mathrm{i}x}}{x^2+1}\,\mathrm{d}x+\int_{C_R}\frac{\mathrm{e}^{\mathrm{i}z}}{z^2+1}\,\mathrm{d}z=2\pi\mathrm{i}\cdot\frac{\mathrm{e}^{-1}}{2\mathrm{i}}=\frac{\pi}{\mathrm{e}}.$$
在 $C_R$ 上 $|\mathrm{e}^{\mathrm{i}z}|=\mathrm{e}^{-R\sin\theta}\le1$，且 $|z^2+1|\ge R^2-1$，故 $\left|\int_{C_R}f(z)\,\mathrm{d}z\right|\le\frac{\pi R}{R^2-1}\to0\ (R\to\infty)$。令 $R\to\infty$ 并取实部：
$$I=\int_{-\infty}^{+\infty}\frac{\cos x}{x^2+1}\,\mathrm{d}x=\operatorname{Re}\left(\frac{\pi}{\mathrm{e}}\right)=\frac{\pi}{\mathrm{e}}.$$`,
      explanation: String.raw`$\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}\cos mx\,\mathrm{d}x$ 或 $\sin mx$ 型：考虑 $\frac{P(z)}{Q(z)}\mathrm{e}^{\mathrm{i}mz}$，上半平面半圆围道 + 若尔当引理。`,
    },
    {
      id: "cv-e14",
      subject: "复变函数",
      chapter: "第六章 留数理论及其应用",
      source: "钟玉泉《复变函数论》第五版 第六章 §3 例6.23",
      type: "essay",
      difficulty: 2,
      question: String.raw`利用儒歇（Rouché）定理证明方程 $z^7-5z^4+z^2-2=0$ 在单位圆 $|z|<1$ 内恰有 4 个根（按重数计）。`,
      hints: [
        String.raw`在 $|z|=1$ 上比较各项大小，把 $-5z^4$ 看作主部，其余项视为扰动。`,
        String.raw`验证 $|z^7+z^2-2|<|-5z^4|$ 在 $|z|=1$ 上成立，再用儒歇定理。`,
      ],
      steps: [
        { text: String.raw`令 $\varphi(z)=-5z^4$，$\psi(z)=z^7+z^2-2$`, points: 3 },
        { text: String.raw`在 $|z|=1$ 上估计 $|\psi(z)|\le1+1+2=4<5=|\varphi(z)|$`, points: 7 },
        { text: String.raw`$\varphi$ 在 $|z|<1$ 内恰有 4 个零点（$z=0$ 为四重零点）`, points: 5 },
        { text: String.raw`由儒歇定理，原方程在 $|z|<1$ 内恰有 4 个根`, points: 5 },
      ],
      answer: String.raw`令 $\varphi(z)=-5z^4$，$\psi(z)=z^7+z^2-2$。在单位圆周 $|z|=1$ 上，
$$|\psi(z)|=|z^7+z^2-2|\le|z|^7+|z|^2+2=1+1+2=4<5=|-5z^4|=|\varphi(z)|.$$
$\varphi(z)=-5z^4$ 在 $|z|<1$ 内以 $z=0$ 为四重零点，共有 4 个零点（按重数计）。由儒歇定理，$\varphi(z)+\psi(z)=z^7-5z^4+z^2-2$ 在 $|z|<1$ 内也恰有 4 个零点，即原方程在单位圆内恰有 4 个根。`,
      explanation: String.raw`儒歇定理的关键：构造 $\varphi$（零点个数已知）并在边界上验证 $|\psi|<|\varphi|$；通常取次数高、系数大的项作 $\varphi$。`,
    },
    {
      id: "cv-e15",
      subject: "复变函数",
      chapter: "第七章 共形映射",
      source: "钟玉泉《复变函数论》第五版 第七章习题(一)11",
      type: "essay",
      difficulty: 2,
      question: String.raw`求分式线性变换 $w=f(z)$，把单位圆 $|z|<1$ 共形映为单位圆 $|w|<1$，且满足 $f\left(\frac12\right)=0$、$f'\left(\frac12\right)>0$，并求 $z=\infty$ 的像。`,
      hints: [
        String.raw`把单位圆映为单位圆且把 $a$ 映为 $0$ 的分式线性变换的一般形式为 $w=\mathrm{e}^{\mathrm{i}\theta}\frac{z-a}{1-\bar a z}$（$|a|<1$，$\theta\in\mathbb{R}$）。`,
        String.raw`代入 $a=\frac12$，再用 $f'\left(\frac12\right)>0$ 确定 $\mathrm{e}^{\mathrm{i}\theta}$；验证 $|z|=1$ 时 $|w|=1$。`,
      ],
      steps: [
        { text: String.raw`写出一般形式 $w=\mathrm{e}^{\mathrm{i}\theta}\frac{z-\frac12}{1-\frac12 z}=\mathrm{e}^{\mathrm{i}\theta}\frac{2z-1}{2-z}$`, points: 6 },
        { text: String.raw`验证 $|z|=1$ 时 $|2z-1|=|2-z|$，从而 $|w|=1$，即把单位圆映为单位圆`, points: 6 },
        { text: String.raw`求导得 $\left.\frac{\mathrm{d}w}{\mathrm{d}z}\right|_{z=1/2}=\mathrm{e}^{\mathrm{i}\theta}\cdot\frac43>0$，故 $\mathrm{e}^{\mathrm{i}\theta}=1$`, points: 4 },
        { text: String.raw`写出 $w=\frac{2z-1}{2-z}$，并求 $w(\infty)=-2$`, points: 4 },
      ],
      answer: String.raw`将单位圆映为单位圆且把 $a$ 映为 $0$ 的分式线性变换为 $w=\mathrm{e}^{\mathrm{i}\theta}\frac{z-a}{1-\bar a z}\ (|a|<1,\ \theta\in\mathbb{R})$。取 $a=\frac12$：
$$w=\mathrm{e}^{\mathrm{i}\theta}\frac{z-\frac12}{1-\frac12 z}=\mathrm{e}^{\mathrm{i}\theta}\frac{2z-1}{2-z}.$$
当 $|z|=1$ 时，$|2z-1|=|z(2-\bar z)|=|2-\bar z|=|2-z|$，故 $|w|=1$，即它把 $|z|<1$ 映为 $|w|<1$。求导得
$$\frac{\mathrm{d}}{\mathrm{d}z}\left(\frac{2z-1}{2-z}\right)=\frac{3}{(2-z)^2},\qquad \left.\frac{\mathrm{d}w}{\mathrm{d}z}\right|_{z=1/2}=\mathrm{e}^{\mathrm{i}\theta}\cdot\frac43>0,$$
故 $\mathrm{e}^{\mathrm{i}\theta}=1$，所求变换为
$$w=\frac{2z-1}{2-z},$$
且 $z=\infty$ 的像为 $w(\infty)=\lim_{z\to\infty}\frac{2z-1}{2-z}=-2$。`,
      explanation: String.raw`把 $|z|<1$ 映为 $|w|<1$ 且 $w(a)=0$ 的变换只差一个旋转因子 $\mathrm{e}^{\mathrm{i}\theta}$，导数条件用来定这个因子。`,
    },
    {
      id: "cv-e16",
      subject: "复变函数",
      chapter: "第七章 共形映射",
      source: "钟玉泉《复变函数论》第五版 第七章 §3 例7.12 型（带形区域共形映射）",
      type: "essay",
      difficulty: 1,
      question: String.raw`求一个共形映射，把带形区域 $D=\{z:0<\operatorname{Im}z<\pi\}$ 映为上半平面 $\operatorname{Im}w>0$。`,
      hints: [
        String.raw`指数函数 $w=\mathrm{e}^z=\mathrm{e}^x(\cos y+\mathrm{i}\sin y)$ 把水平带形 $0<y<\pi$ 中的点映到辐角在 $(0,\pi)$ 内的点。`,
        String.raw`需验证三件事：映入上半平面、单叶、满射；最后说明导数 $\mathrm{e}^z\neq0$。`,
      ],
      steps: [
        { text: String.raw`取 $w=\mathrm{e}^z$，写 $w=\mathrm{e}^x(\cos y+\mathrm{i}\sin y)$，说明 $\operatorname{Im}w=\mathrm{e}^x\sin y>0$`, points: 6 },
        { text: String.raw`验证单叶性：$\mathrm{e}^{z_1}=\mathrm{e}^{z_2}\Rightarrow z_1-z_2=2k\pi\mathrm{i}$，而 $|y_1-y_2|<\pi$，故 $z_1=z_2$`, points: 7 },
        { text: String.raw`验证满射：任给 $w=re^{\mathrm{i}\varphi}\ (r>0,\ 0<\varphi<\pi)$，取 $z=\ln r+\mathrm{i}\varphi\in D$`, points: 5 },
        { text: String.raw`说明 $(\mathrm{e}^z)'=\mathrm{e}^z\neq0$，故为共形映射`, points: 2 },
      ],
      answer: String.raw`取 $w=\mathrm{e}^z$。设 $z=x+\mathrm{i}y\in D$，则
$$w=\mathrm{e}^x(\cos y+\mathrm{i}\sin y),\qquad \operatorname{Im}w=\mathrm{e}^x\sin y>0,$$
故 $w$ 把 $D$ 映入上半平面。若 $\mathrm{e}^{z_1}=\mathrm{e}^{z_2}$，则 $z_1-z_2=2k\pi\mathrm{i}$；但 $z_1,z_2\in D$ 的虚部之差满足 $|y_1-y_2|<\pi$，只能 $k=0$，即 $z_1=z_2$，所以 $w=\mathrm{e}^z$ 在 $D$ 内单叶。任给 $w=r\mathrm{e}^{\mathrm{i}\varphi}\ (r>0,\ 0<\varphi<\pi)$，取 $z=\ln r+\mathrm{i}\varphi\in D$ 即得 $\mathrm{e}^z=w$，故像集为整个上半平面。又 $(\mathrm{e}^z)'=\mathrm{e}^z\neq0$，所以 $w=\mathrm{e}^z$ 是 $D$ 到上半平面的共形映射。`,
      explanation: String.raw`指数函数把水平带形 $a<\operatorname{Im}z<b$（$0<b-a<2\pi$）共形映为角形区域 $a<\arg w<b$；本题取 $a=0,\ b=\pi$ 即得上半平面。`,
    },
    {
      id: "cv-e17",
      subject: "复变函数",
      chapter: "第八章 解析延拓",
      source: "钟玉泉《复变函数论》第五版 第八章 §2 对称原理（标准题）",
      type: "essay",
      difficulty: 3,
      question: String.raw`设 $f(z)$ 在 $|z|<1$ 内解析，在 $|z|\le1$ 上连续，且在单位圆周 $|z|=1$ 上取实值。证明 $f(z)$ 可以解析延拓到 $|z|>1$，并写出延拓后的表达式。`,
      hints: [
        String.raw`先在 $|z|<1$ 内把 $f$ 展成幂级数 $f(z)=\sum a_nz^n$；利用边界取实值证明系数 $a_n$ 都是实数。`,
        String.raw`对 $|z|>1$ 定义 $F(z)=\overline{f(1/\bar z)}$；由系数为实数得 $F(z)=\sum a_nz^{-n}$，它在 $|z|>1$ 内解析且与 $f$ 在单位圆周上一致。`,
      ],
      steps: [
        { text: String.raw`在 $|z|<1$ 内展开 $f(z)=\sum a_nz^n$，由 $|z|=1$ 上 $f$ 取实值推出 $\bar a_n=a_n$`, points: 6 },
        { text: String.raw`定义 $|z|>1$ 上的 $F(z)=\overline{f(1/\bar z)}$，写出 $F(z)=\sum a_nz^{-n}$ 在 $|z|>1$ 内解析`, points: 6 },
        { text: String.raw`验证在 $|z|=1$ 上 $F(z)=\overline{f(z)}=f(z)$，故 $F$ 在圆周上与 $f$ 连续衔接`, points: 4 },
        { text: String.raw`由解析延拓唯一性（或莫雷拉定理）得 $f$ 可解析延拓到 $|z|>1$，延拓式即该分段函数`, points: 4 },
      ],
      answer: String.raw`记 $f(z)=\sum_{n=0}^{\infty}a_nz^n\ (|z|<1)$。对 $0<r<1$，令 $z=r\mathrm{e}^{\mathrm{i}\theta}$ 可得 $a_nr^n=\frac{1}{2\pi}\int_0^{2\pi}f(r\mathrm{e}^{\mathrm{i}\theta})\mathrm{e}^{-\mathrm{i}n\theta}\,\mathrm{d}\theta$，令 $r\to1^-$ 并利用 $f$ 在闭圆盘上连续及边界取实值，两边取共轭得 $\overline{a_n}=a_n$，即系数都是实数。于是函数
$$F(z)=\begin{cases}f(z), & |z|\le1,\\[2pt] \overline{f\left(\overline{1/z}\right)}=\displaystyle\sum_{n=0}^{\infty}a_nz^{-n}, & |z|>1\end{cases}$$
在 $|z|>1$ 内解析（这是 $f(1/z)$ 在 $|z|>1$ 内的幂级数展开），且当 $|z|=1$ 时 $\overline{1/z}=z$，故 $F(z)=\overline{f(z)}=f(z)$。因此 $F$ 在 $|z|<1$ 与 $|z|>1$ 内都解析，在 $|z|=1$ 上连续且两侧一致；由解析延拓唯一性，$F$ 在 $\mathbb{C}\setminus\{\infty\}$ 上解析，即 $f$ 可解析延拓到 $|z|>1$，延拓为 $F$。`,
      explanation: String.raw`这就是黎曼–施瓦茨对称原理（圆弧情形）：边界上取实值时用 $F(z)=\overline{f(1/\bar z)}$ 沿单位圆作对称延拓；若边界取纯虚值，则应取 $F(z)=-\overline{f(1/\bar z)}$。`,
    },
    {
      id: "cv-e18",
      subject: "复变函数",
      chapter: "第九章 调和函数",
      source: "钟玉泉《复变函数论》第五版 第三章习题(一)16(2)",
      type: "essay",
      difficulty: 2,
      question: String.raw`已知 $u(x,y)=\mathrm{e}^x(x\cos y-y\sin y)$ 是解析函数 $f(z)=u+\mathrm{i}v$ 的实部，且 $f(0)=0$，求 $f(z)$（用 $z$ 表示）及虚部 $v(x,y)$。`,
      hints: [
        String.raw`先由 C-R 方程 $v_y=u_x$ 对 $y$ 积分求 $v$（含 $\varphi(x)$），再用 $v_x=-u_y$ 定出 $\varphi(x)$。`,
        String.raw`也可以直接求 $f'(z)=u_x-\mathrm{i}u_y$，化简后认出它是 $(1+z)\mathrm{e}^z$，再积分并用 $f(0)=0$。`,
      ],
      steps: [
        { text: String.raw`求 $u_x=\mathrm{e}^x[(x+1)\cos y-y\sin y]$，$u_y=\mathrm{e}^x[-(x+1)\sin y-y\cos y]$`, points: 4 },
        { text: String.raw`由 $v_y=u_x$ 积分得 $v=\mathrm{e}^x(x\sin y+y\cos y)+\varphi(x)$`, points: 6 },
        { text: String.raw`由 $v_x=-u_y$ 得 $\varphi'(x)=0$，即 $\varphi=C$`, points: 5 },
        { text: String.raw`写出 $f(z)=z\mathrm{e}^z+\mathrm{i}C$，由 $f(0)=0$ 得 $C=0$，故 $f(z)=z\mathrm{e}^z$`, points: 5 },
      ],
      answer: String.raw`$u_x=\mathrm{e}^x[(x+1)\cos y-y\sin y]$，$u_y=\mathrm{e}^x[-(x+1)\sin y-y\cos y]$。由 $v_y=u_x$ 对 $y$ 积分得
$$v=\mathrm{e}^x(x\sin y+y\cos y)+\varphi(x).$$
再由 $v_x=-u_y$：$v_x=\mathrm{e}^x[(x+1)\sin y+y\cos y]+\varphi'(x)=\mathrm{e}^x[(x+1)\sin y+y\cos y]$，故 $\varphi'(x)=0$，$\varphi(x)=C$。于是
$$f(z)=u+\mathrm{i}v=\mathrm{e}^x\bigl[x\cos y-y\sin y+\mathrm{i}(x\sin y+y\cos y)\bigr]+\mathrm{i}C=z\mathrm{e}^z+\mathrm{i}C.$$
由 $f(0)=0$ 得 $C=0$，所以 $f(z)=z\mathrm{e}^z$，虚部为 $v=\mathrm{e}^x(x\sin y+y\cos y)$。`,
      explanation: String.raw`已知实部求解析函数：先用 C-R 方程积分求 $v$；想写回 $z$ 的表达式时，可用 $f'(z)=u_x-\mathrm{i}u_y$ 或直接拼出 $u+\mathrm{i}v$。`,
    },

    /* ======================= 常微分方程（王高雄《常微分方程》第四版） ======================= */
    {
      id: "ode-e01",
      subject: "常微分方程",
      chapter: "第二章 一阶微分方程的初等解法",
      source: "王高雄《常微分方程》第四版 第二章 标准题型",
      type: "essay",
      difficulty: 1,
      question: String.raw`求初值问题 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{x^2+y^2}{2xy}$，$y(1)=2$ 的解。`,
      hints: [
        String.raw`右端是 $\frac yx$ 的函数（齐次方程），令 $y=ux$，则 $y'=u+xu'$。`,
        String.raw`代入后分离变量：$\frac{2u}{1-u^2}\,\mathrm{d}u=\frac{\mathrm{d}x}{x}$；积分后回代 $u=y/x$，最后用 $y(1)=2$ 定常数并注意取正支。`,
      ],
      steps: [
        { text: String.raw`令 $y=ux$，代入化为可分离变量方程 $x\dfrac{\mathrm{d}u}{\mathrm{d}x}=\dfrac{1-u^2}{2u}$`, points: 6 },
        { text: String.raw`分离变量积分：$-\ln|1-u^2|=\ln|x|+C_1$，即 $x(1-u^2)=C$`, points: 6 },
        { text: String.raw`回代 $u=y/x$ 得通解 $x^2-y^2=Cx$`, points: 4 },
        { text: String.raw`代入 $y(1)=2$ 得 $C=-3$，取正支得 $y=\sqrt{x^2+3x}$（$x>0$）`, points: 4 },
      ],
      answer: String.raw`令 $y=ux$，则 $\frac{\mathrm{d}y}{\mathrm{d}x}=u+x\frac{\mathrm{d}u}{\mathrm{d}x}$，代入得
$$u+x\frac{\mathrm{d}u}{\mathrm{d}x}=\frac{1+u^2}{2u}\quad\Longrightarrow\quad x\frac{\mathrm{d}u}{\mathrm{d}x}=\frac{1-u^2}{2u}.$$
分离变量并积分：
$$\int\frac{2u}{1-u^2}\,\mathrm{d}u=\int\frac{\mathrm{d}x}{x}\quad\Longrightarrow\quad -\ln|1-u^2|=\ln|x|+C_1,$$
即 $x(1-u^2)=C$。回代 $u=y/x$ 得通解 $x^2-y^2=Cx$。由 $y(1)=2$ 得 $1-4=C$，即 $C=-3$，于是 $x^2-y^2=-3x$，$y^2=x^2+3x$。因 $y(1)=2>0$，取正支
$$y=\sqrt{x^2+3x},\qquad x>0.$$`,
      explanation: String.raw`齐次方程 $y'=\varphi(y/x)$ 的固定代换是 $y=ux$；分离变量时除以 $1-u^2$ 会漏掉 $u=\pm1$（即 $y=\pm x$）两个解，需另行检查。`,
    },
    {
      id: "ode-e02",
      subject: "常微分方程",
      chapter: "第二章 一阶微分方程的初等解法",
      source: "王高雄《常微分方程》第四版 第二章 积分因子标准题型",
      type: "essay",
      difficulty: 2,
      question: String.raw`求方程 $(3xy+y^2)\,\mathrm{d}x+(x^2+xy)\,\mathrm{d}y=0$ 的通解。`,
      hints: [
        String.raw`记 $M=3xy+y^2$，$N=x^2+xy$，先算 $M_y$ 与 $N_x$ 判断是否恰当。`,
        String.raw`若 $\frac{M_y-N_x}{N}$ 只含 $x$，则积分因子 $\mu(x)=\mathrm{e}^{\int\frac{M_y-N_x}{N}\mathrm{d}x}$；乘上 $\mu$ 后凑全微分或按 $u=\int M\,\mathrm{d}x+\varphi(y)$ 求原函数。`,
      ],
      steps: [
        { text: String.raw`验证 $M_y=3x+2y\neq 2x+y=N_x$，非恰当；且 $\dfrac{M_y-N_x}{N}=\dfrac1x$ 只含 $x$`, points: 6 },
        { text: String.raw`取积分因子 $\mu(x)=\mathrm{e}^{\int\frac{\mathrm{d}x}{x}}=x$，乘后得 $(3x^2y+xy^2)\mathrm{d}x+(x^3+x^2y)\mathrm{d}y=0$ 并验证恰当`, points: 4 },
        { text: String.raw`求原函数：$u=\int(3x^2y+xy^2)\mathrm{d}x=x^3y+\frac12x^2y^2+\varphi(y)$，由 $u_y=x^3+x^2y$ 得 $\varphi'(y)=0$`, points: 6 },
        { text: String.raw`得通解 $x^3y+\frac12x^2y^2=C$，并指出 $x=0$ 也是解`, points: 4 },
      ],
      answer: String.raw`记 $M=3xy+y^2,\ N=x^2+xy$，则 $M_y=3x+2y,\ N_x=2x+y$，两者不等，方程非恰当。但
$$\frac{M_y-N_x}{N}=\frac{x+y}{x(x+y)}=\frac1x$$
只依赖于 $x$，故存在只含 $x$ 的积分因子
$$\mu(x)=\mathrm{e}^{\int\frac1x\,\mathrm{d}x}=x.$$
以 $x$ 乘原方程得
$$(3x^2y+xy^2)\,\mathrm{d}x+(x^3+x^2y)\,\mathrm{d}y=0,$$
此时 $\frac{\partial}{\partial y}(3x^2y+xy^2)=3x^2+2xy=\frac{\partial}{\partial x}(x^3+x^2y)$，方程为恰当方程。取
$$u=\int(3x^2y+xy^2)\,\mathrm{d}x=x^3y+\frac12x^2y^2+\varphi(y),$$
由 $u_y=x^3+x^2y+\varphi'(y)=x^3+x^2y$ 得 $\varphi'(y)=0$，$\varphi$ 为常数。故通解为
$$x^3y+\frac12x^2y^2=C\quad(\text{即 }2x^3y+x^2y^2=C).$$
此外，乘 $\mu$ 时除以了 $x$，直接验证 $x=0$ 也是原方程的解。`,
      explanation: String.raw`积分因子的两种常用判别：$\frac{M_y-N_x}{N}$ 只含 $x$ 时 $\mu=\mu(x)$；$\frac{N_x-M_y}{M}$ 只含 $y$ 时 $\mu=\mu(y)$。`,
    },
    {
      id: "ode-e03",
      subject: "常微分方程",
      chapter: "第三章 一阶微分方程的解的存在定理",
      source: "王高雄《常微分方程》第四版 第三章 Picard 逐步逼近标准题型",
      type: "essay",
      difficulty: 2,
      question: String.raw`用 Picard 逐步逼近法求初值问题 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=2xy$，$y(0)=1$ 的近似解序列，并求其极限。`,
      hints: [
        String.raw`把初值问题写成等价的积分方程 $y(x)=y_0+\int_{x_0}^x f(t,y(t))\,\mathrm{d}t$，由此构造迭代 $\varphi_n(x)=1+\int_0^x 2t\,\varphi_{n-1}(t)\,\mathrm{d}t$，$\varphi_0(x)\equiv1$。`,
        String.raw`依次算出 $\varphi_1,\varphi_2$，归纳出 $\varphi_n(x)=\sum_{k=0}^n\frac{x^{2k}}{k!}$，再认出它是 $e^{x^2}$ 的泰勒部分和。`,
      ],
      steps: [
        { text: String.raw`写出 Picard 迭代公式 $\varphi_n(x)=1+\int_0^x 2t\,\varphi_{n-1}(t)\,\mathrm{d}t$，$\varphi_0(x)\equiv1$`, points: 5 },
        { text: String.raw`计算 $\varphi_1(x)=1+x^2$，$\varphi_2(x)=1+x^2+\frac{x^4}{2}$`, points: 5 },
        { text: String.raw`归纳得 $\varphi_n(x)=\sum_{k=0}^n\frac{x^{2k}}{k!}$`, points: 5 },
        { text: String.raw`令 $n\to\infty$ 得 $\sum_{k=0}^\infty\frac{x^{2k}}{k!}=\mathrm{e}^{x^2}$，对一切 $x\in\mathbb{R}$ 收敛，即为初值问题的解`, points: 5 },
      ],
      answer: String.raw`初值问题等价于积分方程
$$y(x)=1+\int_0^x 2t\,y(t)\,\mathrm{d}t.$$
取 $\varphi_0(x)\equiv1$，Picard 迭代为
$$\varphi_n(x)=1+\int_0^x 2t\,\varphi_{n-1}(t)\,\mathrm{d}t\qquad(n=1,2,\cdots).$$
逐次计算：
$$\varphi_1(x)=1+\int_0^x 2t\,\mathrm{d}t=1+x^2,$$
$$\varphi_2(x)=1+\int_0^x 2t(1+t^2)\,\mathrm{d}t=1+x^2+\frac{x^4}{2},$$
一般地可归纳得
$$\varphi_n(x)=\sum_{k=0}^{n}\frac{x^{2k}}{k!}=1+x^2+\frac{x^4}{2!}+\cdots+\frac{x^{2n}}{n!}.$$
对任意 $x\in\mathbb{R}$，这是 $\mathrm{e}^{x^2}$ 的泰勒展开的部分和，故 $\lim_{n\to\infty}\varphi_n(x)=\mathrm{e}^{x^2}$。容易验证 $y=\mathrm{e}^{x^2}$ 满足 $y'=2x\mathrm{e}^{x^2}=2xy$ 且 $y(0)=1$，所以初值问题的解为
$$y=\mathrm{e}^{x^2},\qquad x\in\mathbb{R}.$$`,
      explanation: String.raw`Picard 迭代的收敛性由存在唯一性定理保证；对 $y'=2xy$ 这类方程，迭代序列恰是某个初等函数泰勒展开的部分和，从而可以“看出”解。`,
    },
    {
      id: "ode-e04",
      subject: "常微分方程",
      chapter: "第三章 一阶微分方程的解的存在定理",
      source: "王高雄《常微分方程》第四版 第三章 §3.3.2 例5 型（克莱罗方程）",
      type: "essay",
      difficulty: 2,
      question: String.raw`求方程 $y=xy'+(y')^2$ 的通解及奇解。`,
      hints: [
        String.raw`这是 Clairaut（克莱罗）方程 $y=xp+p^2$（$p=y'$）。两边对 $x$ 求导，注意 $y'=p$。`,
        String.raw`求导后得到 $(x+2p)\frac{\mathrm{d}p}{\mathrm{d}x}=0$：一支 $\frac{\mathrm{d}p}{\mathrm{d}x}=0$ 给通解；另一支 $x+2p=0$ 给奇解（包络）。`,
      ],
      steps: [
        { text: String.raw`令 $p=y'$，方程 $y=xp+p^2$ 两边对 $x$ 求导：$p=p+(x+2p)\frac{\mathrm{d}p}{\mathrm{d}x}$`, points: 6 },
        { text: String.raw`由 $\frac{\mathrm{d}p}{\mathrm{d}x}=0$ 得 $p=C$，通解 $y=Cx+C^2$`, points: 4 },
        { text: String.raw`由 $x+2p=0$ 得 $p=-\frac x2$，代入原方程得 $y=-\frac{x^2}{4}$`, points: 6 },
        { text: String.raw`验证它是解，且对任意 $C$ 都不被 $y=Cx+C^2$ 包含（对应包络），故为奇解`, points: 4 },
      ],
      answer: String.raw`令 $p=y'=\frac{\mathrm{d}y}{\mathrm{d}x}$，方程即 $y=xp+p^2$。两边对 $x$ 求导：
$$p=p+(x+2p)\frac{\mathrm{d}p}{\mathrm{d}x}\quad\Longrightarrow\quad (x+2p)\frac{\mathrm{d}p}{\mathrm{d}x}=0.$$
(1) 若 $\frac{\mathrm{d}p}{\mathrm{d}x}=0$，则 $p=C$（常数），代入得通解
$$y=Cx+C^2\qquad(C\text{ 为任意常数}).$$
(2) 若 $x+2p=0$，则 $p=-\frac x2$，代入原方程得
$$y=x\left(-\frac x2\right)+\left(-\frac x2\right)^2=-\frac{x^2}{4}.$$
直接验证：$y=-\frac{x^2}{4}$ 时 $y'=-\frac x2$，$xy'+(y')^2=-\frac{x^2}{2}+\frac{x^2}{4}=-\frac{x^2}{4}=y$，故它是解。而方程 $-\frac{x^2}{4}=Cx+C^2$ 即 $(x+2C)^2=0$，只给出孤立切点，不能由通解取某个 $C$ 得到，因此
$$y=-\frac{x^2}{4}$$
是奇解（通解直线族的包络）。`,
      explanation: String.raw`Clairaut 方程 $y=xp+f(p)$ 的通解是直线族 $y=Cx+f(C)$，奇解由 $x+f'(p)=0$ 消去 $p$ 得到（若存在）。`,
    },
    {
      id: "ode-e05",
      subject: "常微分方程",
      chapter: "第四章 高阶微分方程",
      source: "王高雄《常微分方程》第四版 第四章 §4.3 例3 型（已知一解求通解的降阶法）",
      type: "essay",
      difficulty: 1,
      question: String.raw`已知 $y_1=x$ 是方程 $y''-\dfrac{2}{x}y'+\dfrac{2}{x^2}y=0$（$x\neq0$）的一个解，求其通解。`,
      hints: [
        String.raw`令 $y=xv(x)$，求 $y',y''$ 代入；注意 $(2/x)y'$ 中的 $v'$ 项与 $y''$ 中的 $v'$ 项会抵消。`,
        String.raw`也可用降阶公式：$v'=\frac{1}{y_1^2}\mathrm{e}^{-\int p(x)\,\mathrm{d}x}$，其中 $p(x)=-\frac2x$。`,
      ],
      steps: [
        { text: String.raw`令 $y=xv(x)$，则 $y'=v+xv'$，$y''=2v'+xv''$，代入原方程`, points: 6 },
        { text: String.raw`化简得 $xv''=0$，在 $x\neq0$ 上 $v''=0$`, points: 7 },
        { text: String.raw`积分得 $v=C_1+C_2x$，通解 $y=C_1x+C_2x^2$（$x\neq0$）`, points: 4 },
        { text: String.raw`指出 $y_1=x,\ y_2=x^2$ 的 Wronskian 为 $x^2\neq0$，线性无关，故为通解且可延拓到 $x=0$`, points: 3 },
      ],
      answer: String.raw`令 $y=xv(x)$，则 $y'=v+xv'$，$y''=2v'+xv''$，代入原方程：
$$\left(2v'+xv''\right)-\frac{2}{x}\left(v+xv'\right)+\frac{2}{x^2}(xv)=xv''+\left(2v'-2v'\right)+\left(-\frac{2v}{x}+\frac{2v}{x}\right)=xv''=0.$$
当 $x\neq0$ 时 $v''=0$，积分两次得 $v=C_1+C_2x$，故
$$y=C_1x+C_2x^2\qquad(x\neq0).$$
$y_1=x$ 与 $y_2=x^2$ 的 Wronskian 为 $W=x\cdot2x-1\cdot x^2=x^2\neq0$，两者线性无关，因此上式是通解；$x=0$ 是可去奇点，解可连续延拓到整个实轴。`,
      explanation: String.raw`已知齐次线性方程的一个非零解 $y_1$，用 $y=y_1v$ 可把二阶方程降为关于 $v'$ 的一阶方程；降阶公式为 $v'=\frac{1}{y_1^2}\mathrm{e}^{-\int p\,\mathrm{d}x}$。本题中 $\mathrm{e}^{-\int(-2/x)\mathrm{d}x}=x^2$，$v'=x^2/x^2=1$。`,
    },
    {
      id: "ode-e06",
      subject: "常微分方程",
      chapter: "第四章 高阶微分方程",
      source: "王高雄《常微分方程》第四版 第四章 §4.2 例6 型（待定系数法，共振情形）",
      type: "essay",
      difficulty: 2,
      question: String.raw`求方程 $y''-2y'+y=x\mathrm{e}^x$ 的通解。`,
      hints: [
        String.raw`先解特征方程 $r^2-2r+1=0$，注意 $r=1$ 是二重根，齐次通解为 $(C_1+C_2x)\mathrm{e}^x$。`,
        String.raw`右端为 $x\mathrm{e}^{\lambda x}$，$\lambda=1$ 恰是二重特征根，故设特解 $y_p=x^2(ax+b)\mathrm{e}^x$；也可令 $y=u\mathrm{e}^x$，方程化为 $u''=x$。`,
      ],
      steps: [
        { text: String.raw`特征方程 $r^2-2r+1=(r-1)^2=0$，$r=1$ 为二重根，齐次通解 $Y=(C_1+C_2x)\mathrm{e}^x$`, points: 4 },
        { text: String.raw`因 $\lambda=1$ 与二重特征根重合，设 $y_p=x^2(ax+b)\mathrm{e}^x$（或令 $y=u\mathrm{e}^x$ 化为 $u''=x$）`, points: 6 },
        { text: String.raw`代入比较系数得 $a=\frac16,\ b=0$，即 $y_p=\frac16x^3\mathrm{e}^x$`, points: 6 },
        { text: String.raw`通解 $y=(C_1+C_2x)\mathrm{e}^x+\frac16x^3\mathrm{e}^x$`, points: 4 },
      ],
      answer: String.raw`特征方程为 $r^2-2r+1=(r-1)^2=0$，$r=1$ 是二重特征根，齐次方程通解为
$$Y=(C_1+C_2x)\mathrm{e}^x.$$
令 $y=u(x)\mathrm{e}^x$，则 $y'=(u'+u)\mathrm{e}^x$，$y''=(u''+2u'+u)\mathrm{e}^x$，代入原方程得
$$y''-2y'+y=u''\mathrm{e}^x=x\mathrm{e}^x\quad\Longrightarrow\quad u''=x.$$
积分两次得 $u=\frac{x^3}{6}+C_1+C_2x$，于是通解为
$$y=\left(\frac{x^3}{6}+C_1+C_2x\right)\mathrm{e}^x,\qquad C_1,C_2\in\mathbb{R}.$$
（若用待定系数法：设 $y_p=x^2(ax+b)\mathrm{e}^x=(ax^3+bx^2)\mathrm{e}^x$，同样由 $u''=6ax+2b=x$ 得 $a=\frac16,\ b=0$。）`,
      explanation: String.raw`待定系数法设特解的口诀：右端 $P_n(x)\mathrm{e}^{\lambda x}$，特解设为 $x^kQ_n(x)\mathrm{e}^{\lambda x}$，其中 $k$ 是 $\lambda$ 作为特征根的重数。本题 $k=2$，$Q_n$ 为一次多项式。`,
    },
    {
      id: "ode-e07",
      subject: "常微分方程",
      chapter: "第四章 高阶微分方程",
      source: "王高雄《常微分方程》第四版 第四章习题 4.3 第5题 同型（欧拉方程）",
      type: "essay",
      difficulty: 2,
      question: String.raw`求 Euler（欧拉）方程 $x^2y''-3xy'+4y=x^2\ln x$（$x>0$）的通解。`,
      hints: [
        String.raw`作自变量代换 $x=\mathrm{e}^t$（即 $t=\ln x$），记 $y(x)=Y(t)$。有 $xy'=Y'$，$x^2y''=Y''-Y'$。`,
        String.raw`代入后变为常系数方程 $Y''-4Y'+4Y=t\mathrm{e}^{2t}$；注意 $2$ 是二重特征根，特解设为 $t^2(at+b)\mathrm{e}^{2t}$。`,
      ],
      steps: [
        { text: String.raw`令 $x=\mathrm{e}^t$，则 $xy'=Y'$，$x^2y''=Y''-Y'$，原方程化为 $Y''-4Y'+4Y=t\mathrm{e}^{2t}$`, points: 6 },
        { text: String.raw`特征方程 $(r-2)^2=0$，齐次通解 $Y=(C_1+C_2t)\mathrm{e}^{2t}$`, points: 4 },
        { text: String.raw`因 $2$ 为二重特征根，设 $Y_p=t^2(at+b)\mathrm{e}^{2t}$，代入得 $6at+2b=t$，故 $a=\frac16,\ b=0$，$Y_p=\frac16t^3\mathrm{e}^{2t}$`, points: 6 },
        { text: String.raw`回代 $t=\ln x$ 得通解 $y=x^2\left[C_1+C_2\ln x+\frac16(\ln x)^3\right]$`, points: 4 },
      ],
      answer: String.raw`令 $x=\mathrm{e}^t$（$t=\ln x$），记 $y(x)=Y(t)$，则
$$xy'=Y',\qquad x^2y''=Y''-Y'.$$
代入原方程得
$$(Y''-Y')-3Y'+4Y=t\mathrm{e}^{2t}\quad\Longrightarrow\quad Y''-4Y'+4Y=t\mathrm{e}^{2t}.$$
特征方程 $r^2-4r+4=(r-2)^2=0$，故齐次通解为 $Y=(C_1+C_2t)\mathrm{e}^{2t}$。因 $\lambda=2$ 为二重特征根，设 $Y_p=t^2(at+b)\mathrm{e}^{2t}$。令 $Y_p=\mathrm{e}^{2t}Q(t)$，则 $(D-2)^2Y_p=\mathrm{e}^{2t}Q''(t)$，方程化为
$$Q''(t)=t,\qquad Q(t)=\frac{t^3}{6},$$
即 $Y_p=\frac16t^3\mathrm{e}^{2t}$。故 $Y=(C_1+C_2t+\frac16t^3)\mathrm{e}^{2t}$，回代 $t=\ln x$、$\mathrm{e}^{2t}=x^2$ 得通解
$$y=x^2\left[C_1+C_2\ln x+\frac{(\ln x)^3}{6}\right],\qquad x>0.$$`,
      explanation: String.raw`Euler 方程 $x^ny^{(n)}+\cdots$ 一律用 $x=\mathrm{e}^t$ 化为常系数方程；$x<0$ 时改用 $x=-\mathrm{e}^t$（即 $t=\ln|x|$）。`,
    },
    {
      id: "ode-e08",
      subject: "常微分方程",
      chapter: "第四章 高阶微分方程",
      source: "王高雄《常微分方程》第四版 第四章 §4.1 例1 同型（常数变易法，右端为 sec）",
      type: "essay",
      difficulty: 2,
      question: String.raw`用常数变易法求方程 $y''+y=\sec x$ 的通解（在 $\cos x\neq0$ 的区间上）。`,
      hints: [
        String.raw`对应齐次方程 $y''+y=0$ 的通解为 $C_1\cos x+C_2\sin x$，取 $y_1=\cos x,\ y_2=\sin x$。`,
        String.raw`令 $y_p=u_1(x)\cos x+u_2(x)\sin x$，并附加条件 $u_1'\cos x+u_2'\sin x=0$，则 $y_p''+y_p=u_1'(-\sin x)+u_2'\cos x$；与 $y_p''+y_p=\sec x$ 联立解出 $u_1',u_2'$。`,
      ],
      steps: [
        { text: String.raw`齐次通解 $Y=C_1\cos x+C_2\sin x$，设 $y_p=u_1\cos x+u_2\sin x$ 且 $u_1'\cos x+u_2'\sin x=0$`, points: 5 },
        { text: String.raw`得 $y_p''+y_p=-u_1'\sin x+u_2'\cos x$，与 $y_p''+y_p=\sec x$ 联立`, points: 6 },
        { text: String.raw`解方程组得 $u_1'=-\tan x,\ u_2'=1$，积分 $u_1=\ln|\cos x|,\ u_2=x$`, points: 6 },
        { text: String.raw`通解 $y=C_1\cos x+C_2\sin x+\cos x\ln|\cos x|+x\sin x$，并注明 $\cos x\neq0$`, points: 3 },
      ],
      answer: String.raw`对应齐次方程 $y''+y=0$ 的通解为 $Y=C_1\cos x+C_2\sin x$，取 $y_1=\cos x,\ y_2=\sin x$。令
$$y_p=u_1(x)\cos x+u_2(x)\sin x,$$
并要求 $u_1'\cos x+u_2'\sin x=0$，则 $y_p'=-u_1\sin x+u_2\cos x$，$y_p''=-u_1\cos x-u_2\sin x-u_1'\sin x+u_2'\cos x$，于是
$$y_p''+y_p=-u_1'\sin x+u_2'\cos x=\sec x.$$
与 $u_1'\cos x+u_2'\sin x=0$ 联立，系数行列式为 $\cos^2x+\sin^2x=1$，解得
$$u_1'=-\frac{\sin x}{\cos x}=-\tan x,\qquad u_2'=\frac{\cos x}{\cos x}=1.$$
积分得 $u_1=\ln|\cos x|$，$u_2=x$。故在 $\cos x\neq0$ 的区间上通解为
$$y=C_1\cos x+C_2\sin x+\cos x\ln|\cos x|+x\sin x.$$`,
      explanation: String.raw`常数变易法的一般公式：$u_1'=-\frac{y_2f}{W}$，$u_2'=\frac{y_1f}{W}$，其中 $W=y_1y_2'-y_1'y_2$ 为 Wronskian；本题 $W=\cos^2x+\sin^2x=1$。`,
    },
    {
      id: "ode-e09",
      subject: "常微分方程",
      chapter: "第五章 线性微分方程组",
      source: "王高雄《常微分方程》第四版 第五章 §5.2.2 例4、例7 型（矩阵指数 exp At）",
      type: "essay",
      difficulty: 2,
      question: String.raw`求矩阵 $A=\begin{pmatrix}1&1\\-1&3\end{pmatrix}$ 的矩阵指数 $\mathrm{e}^{At}$，并写出方程组 $X'=AX$ 的通解。`,
      hints: [
        String.raw`先求 $A$ 的特征值：$\operatorname{tr}A=4,\ \det A=4$，故特征多项式为 $(\lambda-2)^2$，只有特征值 $2$。`,
        String.raw`求 $A-2I$，可检验 $(A-2I)^2=0$；利用 $\mathrm{e}^{At}=\mathrm{e}^{2t}\mathrm{e}^{(A-2I)t}=\mathrm{e}^{2t}\bigl[I+t(A-2I)\bigr]$。`,
      ],
      steps: [
        { text: String.raw`$\det(\lambda I-A)=(\lambda-2)^2$，特征值 $\lambda=2$（二重）`, points: 4 },
        { text: String.raw`$A-2I=\begin{pmatrix}-1&1\\-1&1\end{pmatrix}$，秩为 $1$，只有一个线性无关特征向量 $(1,1)^{\mathsf T}$（亏损）`, points: 4 },
        { text: String.raw`验证 $(A-2I)^2=0$，故 $\mathrm{e}^{At}=\mathrm{e}^{2t}\bigl[I+t(A-2I)\bigr]=\mathrm{e}^{2t}\begin{pmatrix}1-t&t\\-t&1+t\end{pmatrix}$`, points: 7 },
        { text: String.raw`通解 $X=\mathrm{e}^{At}C=\mathrm{e}^{2t}\begin{pmatrix}(1-t)C_1+tC_2\\-tC_1+(1+t)C_2\end{pmatrix}$`, points: 5 },
      ],
      answer: String.raw`由 $\operatorname{tr}A=4$，$\det A=4$ 得特征多项式 $\lambda^2-4\lambda+4=(\lambda-2)^2$，故 $\lambda=2$ 是二重特征值。令 $N=A-2I=\begin{pmatrix}-1&1\\-1&1\end{pmatrix}$，则
$$N^2=\begin{pmatrix}-1&1\\-1&1\end{pmatrix}\begin{pmatrix}-1&1\\-1&1\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}.$$
且 $2I$ 与 $N$ 可交换，所以
$$\mathrm{e}^{At}=\mathrm{e}^{(2I+N)t}=\mathrm{e}^{2t}\mathrm{e}^{Nt}=\mathrm{e}^{2t}(I+tN)=\mathrm{e}^{2t}\begin{pmatrix}1-t&t\\-t&1+t\end{pmatrix}.$$
（因 $N^2=0$，$\mathrm{e}^{Nt}=I+tN$。）于是方程组 $X'=AX$ 的通解为
$$X(t)=\mathrm{e}^{At}C=\mathrm{e}^{2t}\begin{pmatrix}(1-t)C_1+tC_2\\-tC_1+(1+t)C_2\end{pmatrix},\qquad C=\begin{pmatrix}C_1\\C_2\end{pmatrix}\in\mathbb{R}^2.$$`,
      explanation: String.raw`当 $A=\lambda I+N$ 且 $N^2=0$ 时 $\mathrm{e}^{At}=\mathrm{e}^{\lambda t}(I+tN)$；更一般地，若 $N^k=0$，则 $\mathrm{e}^{At}=\mathrm{e}^{\lambda t}\sum_{j=0}^{k-1}\frac{t^j}{j!}N^j$。`,
    },
    {
      id: "ode-e10",
      subject: "常微分方程",
      chapter: "第四章 高阶微分方程",
      source: "王高雄《常微分方程》第四版 第四章习题 4.1 第5题（Wronskian 的 Abel 公式）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $y_1,y_2$ 是二阶齐次线性方程 $y''+p(x)y'+q(x)y=0$ 在区间 $I$ 上的两个解，$p,q\in C(I)$。证明：$\mathrm{(1)}$ 它们的 Wronskian 满足 Abel 公式 $W(x)=W(x_0)\exp\left(-\int_{x_0}^{x}p(s)\,\mathrm{d}s\right)$；$\mathrm{(2)}$ $y_1,y_2$ 线性无关当且仅当 $W(x_0)\neq0$；$\mathrm{(3)}$ 当 $y_1,y_2$ 线性无关时，方程的通解为 $y=C_1y_1+C_2y_2$。`,
      hints: [
        String.raw`$W=y_1y_2'-y_1'y_2$，对 $x$ 求导得 $W'=y_1y_2''-y_1''y_2$，把 $y_i''=-p y_i'-qy_i$ 代入。`,
        String.raw`$W(x_0)=0$ 时，齐次线性方程组 $\begin{cases}c_1y_1(x_0)+c_2y_2(x_0)=0\\ c_1y_1'(x_0)+c_2y_2'(x_0)=0\end{cases}$ 有非零解，对应零初值解；由齐次方程初值问题解的唯一性它恒为零。`,
      ],
      steps: [
        { text: String.raw`(1) $W'=y_1y_2''-y_1''y_2=-p(y_1y_2'-y_1'y_2)=-pW$，解得 $W=W(x_0)\mathrm{e}^{-\int_{x_0}^x p\,\mathrm{d}s}$`, points: 6 },
        { text: String.raw`(2) 线性相关 $\Rightarrow W\equiv0$；反之 $W(x_0)=0\Rightarrow$ 存在不全为零的 $c_1,c_2$ 使 $c_1y_1+c_2y_2$ 在 $x_0$ 处函数值与导数均为零，由唯一性恒为零，故线性相关`, points: 7 },
        { text: String.raw`(3) 任取解 $y$，由初值条件解出 $c_1,c_2$，则 $y-(c_1y_1+c_2y_2)$ 是零初值解，由唯一性恒为零，故 $y=c_1y_1+c_2y_2$`, points: 4 },
        { text: String.raw`指出 $y_1,y_2$ 线性无关时由 (3) 知 $W(x)\neq0$ 恒成立，通解恰为 $C_1y_1+C_2y_2$`, points: 3 },
      ],
      answer: String.raw`(1) 记 $W(x)=y_1y_2'-y_1'y_2$，则
$$W'=y_1y_2''-y_1''y_2=y_1(-py_2'-qy_2)-(-py_1'-qy_1)y_2=-p(y_1y_2'-y_1'y_2)=-pW.$$
这是关于 $W$ 的一阶线性齐次方程，解得
$$W(x)=W(x_0)\exp\left(-\int_{x_0}^{x}p(s)\,\mathrm{d}s\right).$$
特别地，$W(x)$ 在 $I$ 上要么恒为零，要么处处不为零。

(2) 若 $y_1,y_2$ 线性相关，设 $c_1y_1+c_2y_2\equiv0$（$c_1,c_2$ 不全为零），求导得 $c_1y_1'+c_2y_2'\equiv0$，故 $W\equiv0$。反之，若 $W(x_0)=0$，则关于 $c_1,c_2$ 的齐次线性方程组
$$\begin{cases}c_1y_1(x_0)+c_2y_2(x_0)=0,\\ c_1y_1'(x_0)+c_2y_2'(x_0)=0\end{cases}$$
有非零解，于是 $y=c_1y_1+c_2y_2$ 是方程的满足 $y(x_0)=y'(x_0)=0$ 的解。由齐次线性方程零初值解的唯一性，$y\equiv0$，即 $y_1,y_2$ 线性相关。因此 $y_1,y_2$ 线性无关 $\Leftrightarrow W(x_0)\neq0$。

(3) 设 $y_1,y_2$ 线性无关，任取方程的一个解 $y$。由 $\begin{cases}C_1y_1(x_0)+C_2y_2(x_0)=y(x_0)\\ C_1y_1'(x_0)+C_2y_2'(x_0)=y'(x_0)\end{cases}$ 的系数行列式 $W(x_0)\neq0$，可唯一解出 $C_1,C_2$。则 $\tilde y=C_1y_1+C_2y_2$ 与 $y$ 满足相同的初值条件，由解的唯一性 $\tilde y\equiv y$，即 $y=C_1y_1+C_2y_2$。故通解为 $y=C_1y_1+C_2y_2$。`,
      explanation: String.raw`Abel 公式还可推出 Liouville 公式：$W$ 与 $\mathrm{e}^{-\int p}$ 只差一个常数倍。对 $n$ 阶线性方程，$W'=-a_1(x)W$（方程写为 $y^{(n)}+a_1y^{(n-1)}+\cdots+a_n y=0$）。`,
    },
    {
      id: "ode-e11",
      subject: "常微分方程",
      chapter: "第二章 一阶微分方程的初等解法",
      source: "王高雄《常微分方程》第四版 第二章 §2.2 例3 型（伯努利方程）",
      type: "essay",
      difficulty: 1,
      question: String.raw`求初值问题 $\dfrac{\mathrm{d}y}{\mathrm{d}x}+y=\mathrm{e}^{-x}y^2$，$y(0)=2$ 的解。`,
      hints: [
        String.raw`这是 $n=2$ 的伯努利方程，令 $z=y^{1-2}=y^{-1}$，则 $z'=-y^{-2}y'$。`,
        String.raw`方程化为 $z'-z=-\mathrm{e}^{-x}$，用积分因子 $\mu=\mathrm{e}^{-x}$ 得 $(z\mathrm{e}^{-x})'=-\mathrm{e}^{-2x}$；再用 $z(0)=\frac12$ 定常数。`,
      ],
      steps: [
        { text: String.raw`令 $z=y^{-1}$，方程化为线性方程 $z'-z=-\mathrm{e}^{-x}$，且 $z(0)=\frac12$`, points: 5 },
        { text: String.raw`乘积分因子 $\mathrm{e}^{-x}$ 得 $(z\mathrm{e}^{-x})'=-\mathrm{e}^{-2x}$`, points: 5 },
        { text: String.raw`积分得 $z\mathrm{e}^{-x}=\frac12\mathrm{e}^{-2x}+C$，即 $z=\frac12\mathrm{e}^{-x}+C\mathrm{e}^{x}$`, points: 5 },
        { text: String.raw`由 $z(0)=\frac12$ 得 $C=0$，故 $y=\dfrac{1}{z}=2\mathrm{e}^x$（$x\in\mathbb{R}$），代回验证`, points: 5 },
      ],
      answer: String.raw`这是 $n=2$ 的伯努利方程。令 $z=y^{-1}$，则 $z'=-y^{-2}y'$，原方程两边乘以 $-y^{-2}$ 得
$$z'-z=-\mathrm{e}^{-x},\qquad z(0)=\frac{1}{y(0)}=\frac12.$$
以积分因子 $\mathrm{e}^{-x}$ 乘方程：
$$\left(z\mathrm{e}^{-x}\right)'=-\mathrm{e}^{-2x}\quad\Longrightarrow\quad z\mathrm{e}^{-x}=\frac12\mathrm{e}^{-2x}+C,$$
即 $z=\frac12\mathrm{e}^{-x}+C\mathrm{e}^{x}$。代入 $z(0)=\frac12$ 得 $C=0$，所以 $z=\frac12\mathrm{e}^{-x}$，从而
$$y=\frac1z=2\mathrm{e}^x,\qquad x\in\mathbb{R}.$$
验证：$y'=2\mathrm{e}^x$，$y'+y=4\mathrm{e}^x$，而 $\mathrm{e}^{-x}y^2=\mathrm{e}^{-x}\cdot4\mathrm{e}^{2x}=4\mathrm{e}^x$，成立。`,
      explanation: String.raw`伯努利方程 $y'+P(x)y=Q(x)y^n$（$n\neq0,1$）的标准解法：令 $z=y^{1-n}$，化为线性方程 $z'+(1-n)Pz=(1-n)Q$。`,
    },
    {
      id: "ode-e12",
      subject: "常微分方程",
      chapter: "第二章 一阶微分方程的初等解法",
      source: "王高雄《常微分方程》第四版 第二章 §2.1 例3（逻辑斯谛模型）",
      type: "essay",
      difficulty: 2,
      question: String.raw`求 Logistic（逻辑斯谛）方程 $\dfrac{\mathrm{d}N}{\mathrm{d}t}=rN\left(1-\dfrac{N}{K}\right)$ 满足 $N(0)=N_0$（$0<N_0<K$，$r,K>0$ 为常数）的解，并讨论当 $t\to+\infty$ 时 $N(t)$ 的变化趋势。`,
      hints: [
        String.raw`分离变量 $\frac{\mathrm{d}N}{N(1-N/K)}=r\,\mathrm{d}t$，左侧用部分分式 $\frac{K}{N(K-N)}=\frac1N+\frac1{K-N}$。`,
        String.raw`积分得 $\ln\frac{N}{K-N}=rt+C_1$，解出 $N=\frac{K}{1+C\mathrm{e}^{-rt}}$，再由 $N(0)=N_0$ 定出 $C=\frac{K}{N_0}-1$。`,
      ],
      steps: [
        { text: String.raw`分离变量并部分分式：$\left(\frac1N+\frac1{K-N}\right)\mathrm{d}N=r\,\mathrm{d}t$`, points: 5 },
        { text: String.raw`积分得 $\ln\frac{N}{K-N}=rt+C_1$（由 $0<N<K$ 去掉绝对值）`, points: 5 },
        { text: String.raw`解出 $N=\frac{K}{1+C\mathrm{e}^{-rt}}$，代入 $N(0)=N_0$ 得 $C=\frac{K}{N_0}-1>0$`, points: 5 },
        { text: String.raw`得 $N(t)=\frac{K}{1+\left(\frac{K}{N_0}-1\right)\mathrm{e}^{-rt}}$；$t\to+\infty$ 时 $\mathrm{e}^{-rt}\to0$，故 $N(t)\to K$，且 $N(t)$ 单调递增趋于 $K$`, points: 5 },
      ],
      answer: String.raw`当 $N\in(0,K)$ 时分离变量：
$$\frac{\mathrm{d}N}{N\left(1-\frac NK\right)}=r\,\mathrm{d}t\quad\Longleftrightarrow\quad \left(\frac1N+\frac1{K-N}\right)\mathrm{d}N=r\,\mathrm{d}t.$$
积分得
$$\ln N-\ln(K-N)=rt+C_1\quad\Longrightarrow\quad \frac{N}{K-N}=C_2\mathrm{e}^{rt}.$$
解出 $N$：
$$N=\frac{K C_2\mathrm{e}^{rt}}{1+C_2\mathrm{e}^{rt}}=\frac{K}{1+C\mathrm{e}^{-rt}},\qquad C=\frac1{C_2}.$$
由 $N(0)=N_0$ 得 $C=\frac{K}{N_0}-1=\frac{K-N_0}{N_0}>0$，故
$$N(t)=\frac{K}{1+\left(\frac{K}{N_0}-1\right)\mathrm{e}^{-rt}},\qquad t\ge0.$$
由于 $C>0$，$\mathrm{e}^{-rt}$ 随 $t$ 增大而单调递减，故 $N(t)$ 单调递增；且 $\lim_{t\to+\infty}\mathrm{e}^{-rt}=0$，所以
$$\lim_{t\to+\infty}N(t)=K.$$
即种群数量从 $N_0$ 出发单调增长，最终趋于环境容纳量 $K$（S 型增长曲线）。`,
      explanation: String.raw`Logistic 方程是变量分离方程与部分分式结合的典型题；平衡解 $N=0$ 与 $N=K$ 是分离变量时除以 $N(1-N/K)$ 略去的，需要单独讨论。`,
    },

    /* ======================= 近世代数（刘绍学《近世代数基础》第二版） ======================= */
    {
      id: "jds-e01",
      subject: "近世代数",
      chapter: "第一章 对称与群",
      source: "刘绍学《近世代数基础》第二版 第一章 §1.1 预备知识：映射的复合与单射、满射（标准题型）",
      type: "essay",
      difficulty: 1,
      question: String.raw`设 $f:A\to B$，$g:B\to C$ 是两个映射。证明：(1) 若 $g\circ f$ 是单射，则 $f$ 是单射；(2) 若 $g\circ f$ 是满射，则 $g$ 是满射。并各举一例说明反之不成立：$g\circ f$ 是单射时 $g$ 未必是单射；$g\circ f$ 是满射时 $f$ 未必是满射。`,
      hints: [
        String.raw`单射的定义：$f(a_1)=f(a_2)\Rightarrow a_1=a_2$；要证 $f$ 单射，先设 $f(a_1)=f(a_2)$，再两边作用 $g$。`,
        String.raw`满射的定义：对任意 $c\in C$ 存在 $a\in A$ 使 $g\circ f(a)=c$；令 $b=f(a)\in B$ 即可。反例可只取一个元素的集合 $A=\{1\}$、$B=\{1,2\}$、$C=\{1\}$。`,
      ],
      steps: [
        { text: String.raw`(1) 设 $f(a_1)=f(a_2)$，则 $g(f(a_1))=g(f(a_2))$，由 $g\circ f$ 单射得 $a_1=a_2$，故 $f$ 是单射`, points: 6 },
        { text: String.raw`(2) 任取 $c\in C$，由 $g\circ f$ 满射存在 $a\in A$ 使 $g(f(a))=c$；取 $b=f(a)\in B$ 得 $g(b)=c$，故 $g$ 是满射`, points: 6 },
        { text: String.raw`反例：$A=C=\{1\}$，$B=\{1,2\}$，$f(1)=1$，$g(1)=g(2)=1$；此时 $g\circ f$ 是单射，但 $g(1)=g(2)$ 不是单射`, points: 4 },
        { text: String.raw`同一例子中 $g\circ f$ 是满射，但 $f$ 的值域只有 $\{1\}\neq B$，不是满射；说明 (1)(2) 的逆命题均不成立`, points: 4 },
      ],
      answer: String.raw`(1) 设 $f(a_1)=f(a_2)$，其中 $a_1,a_2\in A$。两边作用 $g$ 得 $g(f(a_1))=g(f(a_2))$，即 $(g\circ f)(a_1)=(g\circ f)(a_2)$。因为 $g\circ f$ 是单射，所以 $a_1=a_2$，故 $f$ 是单射。

(2) 任取 $c\in C$。因为 $g\circ f$ 是满射，存在 $a\in A$ 使 $(g\circ f)(a)=c$。令 $b=f(a)\in B$，则 $g(b)=g(f(a))=c$，故 $g$ 是满射。

反例：取 $A=\{1\}$，$B=\{1,2\}$，$C=\{1\}$，定义 $f(1)=1$，$g(1)=g(2)=1$。则 $g\circ f(1)=1$，它既是单射又是满射；但 $g(1)=g(2)$ 而 $1\neq2$，故 $g$ 不是单射；$f$ 的像为 $\{1\}\neq B$，故 $f$ 不是满射。`,
      explanation: String.raw`同理可证：$g\circ f$ 是双射 $\Rightarrow$ $f$ 单射、$g$ 满射。记忆口诀：“内单外满”。`,
    },
    {
      id: "jds-e02",
      subject: "近世代数",
      chapter: "第二章 群",
      source: "刘绍学《近世代数基础》第二版 第二章 §2.3.2 循环群（子群结构定理）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $G=\langle a\rangle$ 是 $n$ 阶循环群。证明：(1) $G$ 的每个子群都是循环群；(2) 对 $n$ 的每个正因数 $d$，$G$ 恰有一个 $d$ 阶子群，即 $\langle a^{n/d}\rangle$。`,
      hints: [
        String.raw`对任意子群 $H\le G$：若 $H=\{e\}$ 结论显然；否则取使 $a^m\in H$ 的最小正整数 $m$，用带余除法证明 $H=\langle a^m\rangle$。`,
        String.raw`先回顾：$a^k$ 的阶为 $\frac{n}{\gcd(n,k)}$。$H$ 的阶为 $d$ 等价于 $\gcd(n,m)=\frac nd$，由此得唯一性。`,
      ],
      steps: [
        { text: String.raw`(1) $H=\{e\}$ 时平凡；否则取最小正整数 $m$ 使 $a^m\in H$，证明 $H=\langle a^m\rangle$（对 $a^k\in H$ 作带余除法 $k=qm+r$，$a^r\in H$ 得 $r=0$）`, points: 6 },
        { text: String.raw`(2) 对 $d\mid n$，$a^{n/d}$ 的阶为 $\frac{n}{\gcd(n,n/d)}=d$，故 $\langle a^{n/d}\rangle$ 是 $d$ 阶子群`, points: 5 },
        { text: String.raw`存在性中每个 $m$ 对应的子群 $\langle a^m\rangle=\langle a^{\gcd(n,m)}\rangle$，即子群只依赖于 $\gcd(n,m)$`, points: 5 },
        { text: String.raw`唯一性：若 $|\langle a^m\rangle|=d$，则 $\gcd(n,m)=\frac nd$，故 $\langle a^m\rangle=\langle a^{n/d}\rangle$`, points: 4 },
      ],
      answer: String.raw`(1) 设 $H\le G=\langle a\rangle$。若 $H=\{e\}$，则 $H=\langle e\rangle$ 是循环群。否则集合 $\{k\in\mathbb{Z}_{>0}:a^k\in H\}$ 非空，取其中最小正整数 $m$。显然 $\langle a^m\rangle\subseteq H$。任取 $a^k\in H$，作带余除法 $k=qm+r$，$0\le r<m$，则
$$a^r=a^{k-qm}=a^k\cdot(a^m)^{-q}\in H.$$
由 $m$ 的最小性，只能 $r=0$，于是 $a^k=(a^m)^q\in\langle a^m\rangle$。故 $H=\langle a^m\rangle$ 是循环群。

(2) 设 $d\mid n$。因为 $a^k$ 的阶为 $\frac{n}{\gcd(n,k)}$，所以
$$\left|\left\langle a^{n/d}\right\rangle\right|=\frac{n}{\gcd(n,n/d)}=\frac{n}{n/d}=d,$$
故 $\langle a^{n/d}\rangle$ 是 $G$ 的 $d$ 阶子群。

再看唯一性。由 (1)，任意子群 $H=\langle a^m\rangle$，其中可设 $0\le m<n$；记 $g=\gcd(n,m)$，则 $\langle a^m\rangle=\langle a^g\rangle$（因为 $a^m=(a^g)^{m/g}$，且存在 $u,v$ 使 $un+vm=g$，故 $a^g=a^{vm}\in\langle a^m\rangle$）。若 $|\langle a^m\rangle|=d$，则 $\frac{n}{g}=d$，即 $g=\frac nd$，从而
$$H=\langle a^g\rangle=\left\langle a^{n/d}\right\rangle.$$
所以 $G$ 恰有一个 $d$ 阶子群 $\langle a^{n/d}\rangle$。`,
      explanation: String.raw`例如在加法群 $G=\mathbb{Z}_{12}$ 中（生成元 $a=\bar1$）：$d=1,2,3,4,6,12$ 对应的子群 $\langle \frac{12}{d}\rangle$ 依次为 $\{\bar0\}$、$\{\bar0,\bar6\}$、$\{\bar0,\bar4,\bar8\}$、$\{\bar0,\bar3,\bar6,\bar9\}$、$\{\bar0,\bar2,\bar4,\bar6,\bar8,\overline{10}\}$、$\mathbb{Z}_{12}$。`,
    },
    {
      id: "jds-e03",
      subject: "近世代数",
      chapter: "第二章 群",
      source: "刘绍学《近世代数基础》第二版 第二章 §2.3.1 生成元集（置换的轮换分解与对换）",
      type: "essay",
      difficulty: 1,
      question: String.raw`在 $5$ 次对称群 $S_5$ 中，设 $\sigma=(1\,2\,3\,4)(2\,4\,5)$（置换从右向左作用）。求 $\sigma$ 的不相交互换（轮换）分解、阶、奇偶性以及 $\sigma^{-1}$ 与 $\sigma^2$。`,
      hints: [
        String.raw`从右向左依次作用：先算 $(2\,4\,5)$，再算 $(1\,2\,3\,4)$。只需跟踪 $1,2,3,4,5$ 各自的像。`,
        String.raw`$k$-轮换可写成 $k-1$ 个对换的乘积，故 $k$-轮换的奇偶性为 $(-1)^{k-1}$；互不相交的轮换乘积的阶等于各轮换阶的最小公倍数。`,
      ],
      steps: [
        { text: String.raw`逐个计算像：$\sigma(1)=2,\ \sigma(2)=1,\ \sigma(3)=4,\ \sigma(4)=5,\ \sigma(5)=3$`, points: 6 },
        { text: String.raw`写成不相交轮换 $\sigma=(1\,2)(3\,4\,5)$`, points: 5 },
        { text: String.raw`阶 $\operatorname{ord}(\sigma)=\operatorname{lcm}(2,3)=6$`, points: 3 },
        { text: String.raw`$\sigma=(1\,2)(3\,5)(3\,4)$ 为 3 个对换之积，是奇置换（不属于 $A_5$）`, points: 3 },
        { text: String.raw`$\sigma^{-1}=(1\,2)(3\,5\,4)$，$\sigma^2=(3\,5\,4)$`, points: 3 },
      ],
      answer: String.raw`按从右向左作用，先做 $(2\,4\,5)$ 再做 $(1\,2\,3\,4)$：
$$\sigma(1)=2,\quad \sigma(2)=(1\,2\,3\,4)(4)=1,\quad \sigma(3)=(1\,2\,3\,4)(3)=4,$$
$$\sigma(4)=(1\,2\,3\,4)(5)=5,\quad \sigma(5)=(1\,2\,3\,4)(2)=3.$$
因此 $\sigma$ 的不相交轮换分解为
$$\sigma=(1\,2)(3\,4\,5).$$
阶为 $\operatorname{lcm}(2,3)=6$。由于 $(3\,4\,5)=(3\,5)(3\,4)$，故 $\sigma=(1\,2)(3\,5)(3\,4)$ 是 3 个对换的乘积，为奇置换，$\sigma\notin A_5$。并且
$$\sigma^{-1}=(1\,2)(3\,5\,4),\qquad \sigma^2=(3\,5\,4).$$
（也可写成 $\sigma^{-1}=(1\,2)(3\,5\,4)$、$\sigma^2=(3\,4\,5)^2=(3\,5\,4)$。）`,
      explanation: String.raw`计算置换乘积时一定要统一作用顺序（本题为从右向左）；把一个轮换 $(i_1i_2\cdots i_k)$ 写成对换 $(i_1i_k)(i_1i_{k-1})\cdots(i_1i_2)$ 可判断奇偶性。`,
    },
    {
      id: "jds-e04",
      subject: "近世代数",
      chapter: "第二章 群",
      source: "刘绍学《近世代数基础》第二版 第二章 §2.5 商群（§2.5.3 商群与正规子群）",
      type: "essay",
      difficulty: 1,
      question: String.raw`设 $G$ 是群，$H$ 是 $G$ 的子群且指数 $[G:H]=2$。证明 $H$ 是 $G$ 的正规子群。`,
      hints: [
        String.raw`指数的含义：$H$ 在 $G$ 中只有两个左陪集，且它们构成 $G$ 的一个划分；其中一个就是 $H$ 本身。`,
        String.raw`对 $a\notin H$，说明 $aH=G\setminus H$，同理 $Ha=G\setminus H$；对 $a\in H$ 显然 $aH=Ha=H$。`,
      ],
      steps: [
        { text: String.raw`$H$ 只有两个左陪集 $H$ 与 $aH$（$a\notin H$），且不交、并集为 $G$，故 $aH=G\setminus H$`, points: 6 },
        { text: String.raw`同理 $H$ 只有两个右陪集 $H$ 与 $Ha$，故 $Ha=G\setminus H$`, points: 5 },
        { text: String.raw`于是对 $a\notin H$ 有 $aH=Ha=G\setminus H$；对 $a\in H$ 有 $aH=H=Ha$`, points: 5 },
        { text: String.raw`故对一切 $g\in G$ 有 $gH=Hg$，即 $H\trianglelefteq G$`, points: 4 },
      ],
      answer: String.raw`若 $H=G$，则结论显然。设 $H\neq G$，任取 $a\in G\setminus H$。因为 $[G:H]=2$，$H$ 的左陪集只有 $H$ 与 $aH$ 两个；它们互不相交且 $H\cup aH=G$，所以
$$aH=G\setminus H.$$
同理，$H$ 的右陪集只有 $H$ 与 $Ha$，故
$$Ha=G\setminus H.$$
于是 $aH=Ha$。对 $h\in H$，显然 $hH=H=Hh$。因此对任意 $g\in G$ 都有 $gH=Hg$，即 $H$ 是 $G$ 的正规子群。`,
      explanation: String.raw`等价地说：$H\trianglelefteq G\Leftrightarrow$ 对任意 $g\in G$ 有 $gHg^{-1}=H$。指数为 2 的正规子群给出的商群 $G/H$ 是 2 阶群，必为循环群。`,
    },
    {
      id: "jds-e05",
      subject: "近世代数",
      chapter: "第二章 群",
      source: "刘绍学《近世代数基础》第二版 第二章 §2.6.2 同态与商群（群同态基本定理）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $f:G\to G'$ 是两个群的同态映射。证明群同态基本定理：$\ker f\trianglelefteq G$，且 $G/\ker f\cong\operatorname{Im}f$。`,
      hints: [
        String.raw`先证 $\ker f$ 是子群：$e\in\ker f$；若 $a,b\in\ker f$，则 $f(ab^{-1})=f(a)f(b)^{-1}=e$。再证正规性：对 $g\in G$，$a\in\ker f$，$f(gag^{-1})=f(g)f(a)f(g)^{-1}=e$。`,
        String.raw`定义 $\varphi(gK)=f(g)$（$K=\ker f$）：先验证与陪集代表元的选取无关，再证同态、单射（$\ker\varphi=K$）和满射到 $\operatorname{Im}f$。`,
      ],
      steps: [
        { text: String.raw`证 $K=\ker f$ 是子群：$f(e)=e'$；$a,b\in K\Rightarrow f(ab^{-1})=f(a)f(b)^{-1}=e'$`, points: 4 },
        { text: String.raw`证正规性：$f(gag^{-1})=f(g)e'f(g)^{-1}=e'$，故 $gKg^{-1}\subseteq K$，$K\trianglelefteq G$`, points: 4 },
        { text: String.raw`定义 $\varphi:G/K\to\operatorname{Im}f,\ gK\mapsto f(g)$，验证良定义性（$g_1K=g_2K\Rightarrow f(g_1)=f(g_2)$）与同态性`, points: 6 },
        { text: String.raw`$\ker\varphi=K$ 给出单射；由定义 $\varphi$ 满射到 $\operatorname{Im}f$，故 $G/K\cong\operatorname{Im}f$`, points: 6 },
      ],
      answer: String.raw`记 $K=\ker f=\{g\in G:f(g)=e'\}$。

(1) $K$ 是子群：$f(e)=e'$，故 $e\in K$；若 $a,b\in K$，则 $f(ab^{-1})=f(a)f(b)^{-1}=e'(e')^{-1}=e'$，故 $ab^{-1}\in K$。

(2) $K$ 正规：对 $g\in G$，$a\in K$，有 $f(gag^{-1})=f(g)f(a)f(g)^{-1}=f(g)e'f(g)^{-1}=e'$，故 $gag^{-1}\in K$，即 $gKg^{-1}\subseteq K$，所以 $K\trianglelefteq G$。

(3) 定义映射 $\varphi:G/K\to\operatorname{Im}f$，$\varphi(gK)=f(g)$。若 $g_1K=g_2K$，则 $g_1^{-1}g_2\in K$，故 $f(g_1)^{-1}f(g_2)=f(g_1^{-1}g_2)=e'$，即 $f(g_1)=f(g_2)$，所以 $\varphi$ 良定义。又
$$\varphi(g_1K\cdot g_2K)=\varphi(g_1g_2K)=f(g_1g_2)=f(g_1)f(g_2)=\varphi(g_1K)\varphi(g_2K),$$
故 $\varphi$ 是同态。若 $\varphi(gK)=e'$，则 $f(g)=e'$，即 $g\in K$，故 $gK=K$，所以 $\ker\varphi=\{K\}$，$\varphi$ 单射。对任意 $f(g)\in\operatorname{Im}f$，有 $\varphi(gK)=f(g)$，故 $\varphi$ 满射到 $\operatorname{Im}f$。综上，$G/K\cong\operatorname{Im}f$。`,
      explanation: String.raw`证明中把 $f(ab^{-1})$ 写清楚即可；核心是构造 $\varphi(gK)=f(g)$ 并验证“良定义 + 同态 + 单射 + 满射”。`,
    },
    {
      id: "jds-e06",
      subject: "近世代数",
      chapter: "第二章 群",
      source: "刘绍学《近世代数基础》第二版 第二章 §2.6 同态（同态的定义与例子）",
      type: "essay",
      difficulty: 2,
      question: String.raw`求从加法群 $\mathbb{Z}_{12}$ 到加法群 $\mathbb{Z}_{18}$ 的全部群同态，并逐一写出其核与像。`,
      hints: [
        String.raw`$\mathbb{Z}_{12}=\langle \bar 1\rangle$ 是循环群，故同态 $\varphi$ 完全由 $a=\varphi(\bar 1)\in\mathbb{Z}_{18}$ 决定：$\varphi(\bar k)=ka$。`,
        String.raw`$\varphi$ 良定义要求 $\varphi(\overline{12})=12a=\bar 0$，即 $18\mid 12a$，等价于 $3\mid a$；核为 $\{\bar k:ka=\bar 0\}$。`,
      ],
      steps: [
        { text: String.raw`设 $a=\varphi(\bar 1)\in\mathbb{Z}_{18}$，则 $\varphi(\bar k)=ka$，且良定义条件 $12a\equiv0\ (\mathrm{mod}\ 18)$`, points: 5 },
        { text: String.raw`解 $18\mid12a\Leftrightarrow 3\mid a$，得 $a\in\{0,3,6,9,12,15\}$，共 $6=\gcd(12,18)$ 个同态`, points: 6 },
        { text: String.raw`逐个求核：$a=0$ 时为 $\mathbb{Z}_{12}$；$a=3,15$ 时为 $\{\bar0,\bar6\}$；$a=6,12$ 时为 $\{\bar0,\bar3,\bar6,\bar9\}$；$a=9$ 时为 $\{0,2,4,6,8,10\}$`, points: 5 },
        { text: String.raw`对应像：$a=0$ 为 $\{0\}$；$a=3,15$ 为 $\langle3\rangle$（6 阶）；$a=6,12$ 为 $\langle6\rangle=\{0,6,12\}$（3 阶）；$a=9$ 为 $\{0,9\}$（2 阶），且 $|\operatorname{Im}|=[\mathbb{Z}_{12}:\ker]$`, points: 4 },
      ],
      answer: String.raw`设 $\varphi:\mathbb{Z}_{12}\to\mathbb{Z}_{18}$ 是群同态，记 $a=\varphi(\bar1)\in\mathbb{Z}_{18}$。由于 $\bar k=k\cdot\bar1$，有 $\varphi(\bar k)=ka$，故同态由 $a$ 唯一确定。良定义要求
$$\bar0=\varphi(\bar{12})=12a\quad\text{在 }\mathbb{Z}_{18}\text{ 中，即 }18\mid12a\iff 3\mid a.$$
因此 $a\in\{0,3,6,9,12,15\}$，共有 $6=\gcd(12,18)$ 个同态 $\varphi_a(\bar k)=ka$。其核与像如下：
$$\begin{array}{c|c|c}
a & \ker\varphi_a & \operatorname{Im}\varphi_a\\ \hline
0 & \mathbb{Z}_{12} & \{0\}\\
3 & \{\bar0,\bar6\} & \{0,3,6,9,12,15\}\cong\mathbb{Z}_6\\
6 & \{\bar0,\bar3,\bar6,\bar9\} & \{0,6,12\}\cong\mathbb{Z}_3\\
9 & \{0,2,4,6,8,10\} & \{0,9\}\cong\mathbb{Z}_2\\
12 & \{\bar0,\bar3,\bar6,\bar9\} & \{0,6,12\}\cong\mathbb{Z}_3\\
15 & \{\bar0,\bar6\} & \{0,3,6,9,12,15\}\cong\mathbb{Z}_6
\end{array}$$
其中 $a=12$ 与 $a=6$ 的像相同（$12=-6$），$a=15$ 与 $a=3$ 的像相同。`,
      explanation: String.raw`一般结论：$\operatorname{Hom}(\mathbb{Z}_m,\mathbb{Z}_n)$ 有 $\gcd(m,n)$ 个元素，同态 $\varphi_a$ 对应 $a\in\mathbb{Z}_n$ 满足 $\frac{n}{\gcd(m,n)}\mid a$；像同构于 $\mathbb{Z}_{n/\gcd(n,a)}$，核的阶为 $m/|\operatorname{Im}|$。`,
    },
    {
      id: "jds-e07",
      subject: "近世代数",
      chapter: "第三章 环与域",
      source: "刘绍学《近世代数基础》第二版 第三章 §3.1 环与域（整环与域的基本性质）",
      type: "essay",
      difficulty: 1,
      question: String.raw`设 $R$ 是有单位元的交换环且 $R\neq\{0\}$。证明：若 $R$ 是有限整环（无零因子），则 $R$ 是域。`,
      hints: [
        String.raw`对任意固定的 $a\in R$，$a\neq0$，考虑映射 $L_a:R\to R,\ x\mapsto ax$。`,
        String.raw`由无零因子知 $L_a$ 是单射；$R$ 有限，故单射必为满射，于是 $1\in\operatorname{Im}L_a$。`,
      ],
      steps: [
        { text: String.raw`固定 $a\neq0$，定义 $L_a:R\to R,\ x\mapsto ax$`, points: 4 },
        { text: String.raw`验证 $L_a$ 单射：若 $ax=ay$，则 $a(x-y)=0$，由无零因子且 $a\neq0$ 得 $x=y$`, points: 6 },
        { text: String.raw`$R$ 为有限集，单射 $L_a$ 必为满射，故存在 $x\in R$ 使 $ax=1$（注意 $L_a(x)=1$ 即 $ax=1$）`, points: 5 },
        { text: String.raw`于是每个非零元 $a$ 都有逆元，$R$ 是域`, points: 5 },
      ],
      answer: String.raw`对任意 $a\in R$，$a\neq0$，定义映射
$$L_a:R\to R,\qquad x\mapsto ax.$$
若 $L_a(x)=L_a(y)$，则 $ax=ay$，即 $a(x-y)=0$。因 $R$ 无零因子且 $a\neq0$，得 $x-y=0$，即 $x=y$，所以 $L_a$ 是单射。由于 $R$ 是有限集，$R$ 上的单射必为满射，因此 $1\in\operatorname{Im}L_a$，即存在 $x\in R$ 使 $ax=1$。这说明 $R$ 的每个非零元 $a$ 都可逆，故 $R$ 是域。`,
      explanation: String.raw`有限整环是域，但无限整环不一定是域（如 $\mathbb{Z}$）。若把“整环”换成“无零因子的有限环（不一定有单位元）”，结论改为 $R$ 是除环。`,
    },
    {
      id: "jds-e08",
      subject: "近世代数",
      chapter: "第三章 环与域",
      source: "刘绍学《近世代数基础》第二版 第三章 §3.4.3 素理想和极大理想",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $R$ 是有单位元的交换环，$I$ 是 $R$ 的真理想。证明：(1) $I$ 是素理想当且仅当商环 $R/I$ 是整环；(2) $I$ 是极大理想当且仅当商环 $R/I$ 是域。`,
      hints: [
        String.raw`先回忆商环 $R/I$ 的零元是 $I$、单位元是 $1+I$，且 $R/I$ 仍是交换环；真理想 $I\neq R$ 等价于 $1+I\neq I$（即 $1\notin I$）。`,
        String.raw`(1) 中：$I$ 是素理想 $\Leftrightarrow$（$I\neq R$ 且 $ab\in I\Rightarrow a\in I$ 或 $b\in I$）；(2) 证“素/极大”时把 $J\supsetneq I$ 的理想对应到 $R/I$ 的非零理想。`,
      ],
      steps: [
        { text: String.raw`(1) $I$ 素 $\Rightarrow$ $R/I$ 整环：$I\neq R$ 给 $1+I\neq0$；$(a+I)(b+I)=0\Rightarrow ab\in I\Rightarrow a\in I$ 或 $b\in I\Rightarrow$ 无零因子`, points: 5 },
        { text: String.raw`(1) 反向：$R/I$ 整环 $\Rightarrow$ $I\neq R$；$ab\in I\Rightarrow(a+I)(b+I)=0\Rightarrow a\in I$ 或 $b\in I$，故 $I$ 素`, points: 5 },
        { text: String.raw`(2) $I$ 极大 $\Rightarrow$ $R/I$ 域：对 $a+I\neq0$（$a\notin I$），$J=I+(a)$ 是严格包含 $I$ 的理想，故 $J=R$，存在 $r\in R,i\in I$ 使 $1=i+ra$，于是 $(a+I)(r+I)=1+I$`, points: 6 },
        { text: String.raw`(2) 反向：$R/I$ 域，设 $I\subsetneq J\trianglelefteq R$，取 $a\in J\setminus I$，则 $a+I$ 可逆，存在 $r$ 使 $1-ra\in I\subset J$，又 $ra\in J$，故 $1\in J$，$J=R$，$I$ 极大`, points: 4 },
      ],
      answer: String.raw`商环 $R/I$ 仍是交换环，零元为 $I=0+I$，单位元为 $1+I$；$I\neq R$ 等价于 $1+I\neq0+I$。

(1) 若 $I$ 是素理想，则 $I\neq R$，且 $ab\in I\Rightarrow a\in I$ 或 $b\in I$。在 $R/I$ 中若 $(a+I)(b+I)=0+I$，则 $ab\in I$，从而 $a\in I$ 或 $b\in I$，即 $a+I=0$ 或 $b+I=0$，故 $R/I$ 无零因子；又 $R/I$ 是有单位元的非零交换环，所以 $R/I$ 是整环。反之，若 $R/I$ 是整环，则 $1+I\neq0$ 即 $I\neq R$；若 $ab\in I$，则 $(a+I)(b+I)=0$，由整环无零因子得 $a+I=0$ 或 $b+I=0$，即 $a\in I$ 或 $b\in I$，故 $I$ 是素理想。

(2) 若 $I$ 是极大理想，任取 $a+I\neq0$，即 $a\notin I$。则 $J=I+(a)=\{i+ra:i\in I,\ r\in R\}$ 是理想且 $I\subsetneq J$，由极大性 $J=R$，故存在 $i\in I,\ r\in R$ 使 $1=i+ra$。于是
$$(a+I)(r+I)=ar+I=1+I$$
（因为 $1-ar=i\in I$），即 $a+I$ 可逆。故 $R/I$ 是域。反之，设 $R/I$ 是域，$J$ 是理想且 $I\subsetneq J$，取 $a\in J\setminus I$，则 $a+I\neq0$，可逆，存在 $r\in R$ 使 $1-ar\in I\subset J$；又 $ar\in J$，故 $1\in J$，$J=R$。所以 $I$ 是极大理想。`,
      explanation: String.raw`记忆：整环 $\leftrightarrow$ 素理想，域 $\leftrightarrow$ 极大理想。在 $\mathbb{Z}$ 中两者一致：$(p)$ 既素又极大；在 $\mathbb{Z}[x]$ 中 $(x)$ 素但非极大（$\mathbb{Z}[x]/(x)\cong\mathbb{Z}$ 不是域）。`,
    },
    {
      id: "jds-e09",
      subject: "近世代数",
      chapter: "第三章 环与域",
      source: "刘绍学《近世代数基础》第二版 第三章 §3.1.3 同态、理想、商环",
      type: "essay",
      difficulty: 2,
      question: String.raw`求剩余类环 $\mathbb{Z}_{12}$ 的全部理想，并指出其中的极大理想与素理想。`,
      hints: [
        String.raw`$\mathbb{Z}_n$ 的理想与 $n$ 的正因数一一对应：对每个 $d\mid n$，$(d)=d\mathbb{Z}_n=\{\bar0,\bar d,\overline{2d},\cdots\}$；先列出 $12$ 的全部正因数。`,
        String.raw`用商环判断：$(d)$ 极大 $\Leftrightarrow\mathbb{Z}_{12}/(d)\cong\mathbb{Z}_d$ 是域 $\Leftrightarrow d$ 为素数；素理想同理。`,
      ],
      steps: [
        { text: String.raw`指出 $\mathbb{Z}_{12}$ 的理想都形如 $(d)$，其中 $d\mid12$`, points: 6 },
        { text: String.raw`列出全部理想：$(1)=\mathbb{Z}_{12}$，$(2)$，$(3)$，$(4)$，$(6)$，$(12)=(\bar0)$，共 $6$ 个`, points: 6 },
        { text: String.raw`极大理想：$(2)$、$(3)$（商环分别为 $\mathbb{Z}_2$、$\mathbb{Z}_3$，是域）`, points: 4 },
        { text: String.raw`素理想：$(2)$、$(3)$（商环为整环）；其余商环 $\mathbb{Z}_{12},\mathbb{Z}_4,\mathbb{Z}_6$ 均有零因子，不是整环`, points: 4 },
      ],
      answer: String.raw`$\mathbb{Z}_{12}$ 是主理想环，其理想都形如 $(d)=d\mathbb{Z}_{12}$，其中 $d$ 是 $12$ 的正因数（因为 $\mathbb{Z}_{12}$ 的理想与 $\mathbb{Z}$ 中包含 $12\mathbb{Z}$ 的理想一一对应）。$12$ 的正因数为 $1,2,3,4,6,12$，故全部理想为
$$(1)=\mathbb{Z}_{12},\quad \langle\bar2\rangle=\{\bar0,\bar2,\bar4,\bar6,\bar8,\overline{10}\},\quad \langle\bar3\rangle=\{\bar0,\bar3,\bar6,\bar9\},$$
$$\langle\bar4\rangle=\{\bar0,\bar4,\bar8\},\quad \langle\bar6\rangle=\{\bar0,\bar6\},\quad \langle\bar{12}\rangle=\{\bar0\}.$$
对每个 $d\mid12$，有 $\mathbb{Z}_{12}/(d)\cong\mathbb{Z}_d$。由“极大理想 $\Leftrightarrow$ 商环是域”和“素理想 $\Leftrightarrow$ 商环是整环”，只需看 $d=1,2,3,4,6,12$ 中哪些使 $\mathbb{Z}_d$ 是域/整环：
- $d=2,3$ 为素数，$\mathbb{Z}_2,\mathbb{Z}_3$ 是域，故 $(\bar2)$、$(\bar3)$ 是极大理想；
- $d=1$：$\mathbb{Z}_{12}/(1)$ 是零环，不是整环；$d=4,6$：$\mathbb{Z}_4,\mathbb{Z}_6$ 有零因子；$d=12$：$\mathbb{Z}_{12}$ 有零因子（$\bar2\cdot\bar6=\bar0$），$(\bar0)$ 不是素理想。

所以极大理想为 $(\bar2)$、$(\bar3)$；素理想也恰为 $(\bar2)$、$(\bar3)$。`,
      explanation: String.raw`一般地，$\mathbb{Z}_n$ 的极大理想与素理想都是 $(p)$，其中 $p$ 取遍 $n$ 的素因数；它们并不一定两两不同（如 $n=4$ 时只有 $(2)$），且素理想与极大理想一致仅对 $\mathbb{Z}_n$ 这类“零维”环成立。`,
    },
    {
      id: "jds-e10",
      subject: "近世代数",
      chapter: "第三章 环与域",
      source: "刘绍学《近世代数基础》第二版 第三章 §3.4 练习 第1题（Frobenius 同态）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $R$ 是有单位元的交换环，$\operatorname{char}R=p$ 为素数。证明：(1) 对任意 $a,b\in R$，$(a+b)^p=a^p+b^p$；(2) 映射 $\varphi:R\to R,\ a\mapsto a^p$ 是环同态。`,
      hints: [
        String.raw`在交换环中用二项式定理：$(a+b)^p=\sum_{k=0}^{p}C_p^k a^k b^{p-k}$；对 $1\le k\le p-1$，证明素数 $p\mid C_p^k$。`,
        String.raw`特征为 $p$ 意味着对任意 $x\in R$ 有 $px=x+\cdots+x=0$，所以中间项 $C_p^k a^kb^{p-k}=0$。`,
      ],
      steps: [
        { text: String.raw`(1) 由二项式定理展开 $(a+b)^p$`, points: 4 },
        { text: String.raw`证明 $p\mid C_p^k=\frac{p!}{k!(p-k)!}$（$1\le k\le p-1$）：$p$ 整除分子，但不整除 $k!$ 和 $(p-k)!$`, points: 7 },
        { text: String.raw`由 $\operatorname{char}R=p$ 得中间各项 $C_p^ka^kb^{p-k}=0$，故 $(a+b)^p=a^p+b^p$`, points: 5 },
        { text: String.raw`(2) 验证 $\varphi(a+b)=\varphi(a)+\varphi(b)$，$\varphi(ab)=(ab)^p=a^pb^p=\varphi(a)\varphi(b)$，$\varphi(1)=1$，故 $\varphi$ 是环同态`, points: 4 },
      ],
      answer: String.raw`(1) 因为 $R$ 是交换环，可用二项式定理：
$$(a+b)^p=\sum_{k=0}^{p}\binom pk a^k b^{p-k}=a^p+b^p+\sum_{k=1}^{p-1}\binom pk a^k b^{p-k}.$$
对 $1\le k\le p-1$，
$$\binom pk=\frac{p!}{k!(p-k)!}=\frac{p\cdot(p-1)!}{k!(p-k)!}.$$
由于 $p$ 是素数且 $1\le k<p$、$1\le p-k<p$，故 $p\nmid k!$，$p\nmid(p-k)!$；而 $p\mid p\cdot(p-1)!$，所以 $p\mid\binom pk$。记 $\binom pk=pm_k$，其中 $m_k\in\mathbb{Z}$。由于 $\operatorname{char}R=p$ 意味着 $p\cdot x=\underbrace{x+\cdots+x}_{p\text{ 个}}=0$ 对一切 $x\in R$ 成立，故
$$\binom pk a^k b^{p-k}=(p m_k)\,a^k b^{p-k}=m_k\bigl(p\,a^k b^{p-k}\bigr)=0.$$
于是 $(a+b)^p=a^p+b^p$。

(2) 由 (1)，$\varphi(a+b)=(a+b)^p=a^p+b^p=\varphi(a)+\varphi(b)$。又 $R$ 交换，
$$\varphi(ab)=(ab)^p=a^pb^p=\varphi(a)\varphi(b),$$
且 $\varphi(1)=1^p=1$，所以 $\varphi$ 是环同态（称为 Frobenius 同态）。`,
      explanation: String.raw`特征为 $p$ 的交换环中，“$p$ 次方”$a\mapsto a^p$ 是环同态；若 $R$ 是域，$\varphi$ 还是单射（$a^p=0\Rightarrow a=0$），有限域时即为自同构。`,
    },
    {
      id: "jds-e11",
      subject: "近世代数",
      chapter: "第三章 环与域",
      source: "刘绍学《近世代数基础》第二版 第三章 §3.5.3 唯一分解环、Euclid 环、主理想整环",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $R$ 是唯一分解环，$a,b,c\in R$，且 $a,b$ 互素（即 $a,b$ 的公因子都是单位）。证明：若 $a\mid bc$，则 $a\mid c$。`,
      hints: [
        String.raw`先处理 $a$ 为单位或 $a=0$ 的平凡情形，否则把 $a$ 分解成素元的乘积 $a=p_1p_2\cdots p_r$。`,
        String.raw`在唯一分解环中素元 $p$ 满足：$p\mid xy\Rightarrow p\mid x$ 或 $p\mid y$。若某个 $p_i\mid b$，则 $p_i$ 是 $a,b$ 的非单位公因子，与互素矛盾，故每个 $p_i\mid c$，从而 $a\mid c$。`,
      ],
      steps: [
        { text: String.raw`讨论平凡情形；设 $a$ 不是单位，分解 $a=p_1p_2\cdots p_r$ 为素元之积`, points: 4 },
        { text: String.raw`对每个 $p_i$：由 $p_i\mid a\mid bc$ 及素元性质得 $p_i\mid b$ 或 $p_i\mid c$`, points: 7 },
        { text: String.raw`若 $p_i\mid b$，则 $p_i$ 是 $a,b$ 的非单位公因子，与 $(a,b)=1$ 矛盾；故每个 $p_i\mid c$`, points: 6 },
        { text: String.raw`在唯一分解环中，两两（按重数）素因子都整除 $c$ 则乘积 $a=p_1\cdots p_r\mid c$`, points: 3 },
      ],
      answer: String.raw`若 $a$ 是单位，则 $a\mid c$ 显然；以下设 $a$ 不是单位。由 $R$ 是唯一分解环，可分解为素元的乘积
$$a=p_1p_2\cdots p_r\qquad(r\ge1,\ p_i\text{ 为素元}).$$
由 $a\mid bc$ 得 $p_i\mid bc$。素元的性质给出 $p_i\mid b$ 或 $p_i\mid c$。若 $p_i\mid b$，则 $p_i$ 是 $a$ 与 $b$ 的公因子；由于 $p_i$ 是素元从而不是单位，这与“$a,b$ 互素”矛盾。因此对每个 $i$ 都有 $p_i\mid c$。在唯一分解环中，若两两（计重数）的素因子 $p_1,\cdots,p_r$ 都整除 $c$，则它们的乘积 $p_1\cdots p_r=a$ 整除 $c$。故 $a\mid c$。`,
      explanation: String.raw`这是初等数论中“若 $(a,b)=1$ 且 $a\mid bc$，则 $a\mid c$”在唯一分解环中的推广；在 $\mathbb{Z}[\sqrt{-5}]$ 这类非唯一分解环中结论不再成立。`,
    },
    {
      id: "jds-e12",
      subject: "近世代数",
      chapter: "第三章 环与域",
      source: "刘绍学《近世代数基础》第二版 第三章 §3.5.3 命题 3.5.9（Euclid 环是主理想整环）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $R$ 是欧氏环（带函数 $\delta:R\setminus\{0\}\to\mathbb{Z}_{\ge0}$，对任意 $a,b\in R,\ b\neq0$，存在 $q,r\in R$ 使 $a=qb+r$ 且 $r=0$ 或 $\delta(r)<\delta(b)$）。证明 $R$ 的每个理想都是主理想，即欧氏环是主理想环。`,
      hints: [
        String.raw`设 $I$ 是 $R$ 的理想。若 $I=(0)$ 已证；否则 $I\setminus\{0\}$ 非空，取 $\delta$ 值最小的元素 $b\in I\setminus\{0\}$。`,
        String.raw`对任意 $a\in I$ 作带除：$a=qb+r$，则 $r=a-qb\in I$；由 $\delta(b)$ 的最小性，$r\neq0$ 不可能，故 $r=0$。`,
      ],
      steps: [
        { text: String.raw`若 $I=(0)$ 则为主理想；否则取 $b\in I\setminus\{0\}$ 使 $\delta(b)$ 最小（$\delta$ 取值于非负整数，最小值存在）`, points: 5 },
        { text: String.raw`显然 $(b)\subseteq I$（理想对乘法封闭）`, points: 4 },
        { text: String.raw`任取 $a\in I$，写 $a=qb+r$，$r=0$ 或 $\delta(r)<\delta(b)$；由 $r=a-qb\in I$ 及 $b$ 的最小性得 $r=0$`, points: 7 },
        { text: String.raw`于是 $a=qb\in(b)$，故 $I\subseteq(b)$，$I=(b)$ 是主理想`, points: 4 },
      ],
      answer: String.raw`设 $I$ 是欧氏环 $R$ 的任一理想。若 $I=(0)$，它是主理想。若 $I\neq(0)$，则 $I\setminus\{0\}\neq\varnothing$，而 $\delta$ 取值于非负整数，故可在 $I\setminus\{0\}$ 中取一个元素 $b$，使 $\delta(b)$ 达到最小。由于 $I$ 是理想，$(b)=bR\subseteq I$。

任取 $a\in I$。由欧氏环的带除性，存在 $q,r\in R$ 使
$$a=qb+r,\qquad r=0\text{ 或 }\delta(r)<\delta(b).$$
若 $r\neq0$，则 $r=a-qb\in I$（因 $a\in I,\ qb\in I$），且 $\delta(r)<\delta(b)$，与 $b$ 的最小性矛盾。故 $r=0$，即 $a=qb\in(b)$。所以 $I\subseteq(b)$，从而 $I=(b)$。即 $R$ 的每个理想都是主理想。`,
      explanation: String.raw`由此得：欧氏环 $\Rightarrow$ 主理想环 $\Rightarrow$ 唯一分解环。常见欧氏环：$\mathbb{Z}$（$\delta(n)=|n|$）、域上多项式环 $F[x]$（$\delta$ 为次数）、高斯整数环 $\mathbb{Z}[i]$（$\delta=N(a+bi)=a^2+b^2$）。`,
    },
    {
      id: "jds-e13",
      subject: "近世代数",
      chapter: "第三章 环与域",
      source: "刘绍学《近世代数基础》第二版 第三章 §3.5.3 命题 3.5.18（Gauss 环 Z[i] 是 Euclid 环）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $\mathbb{Z}[\mathrm{i}]=\{a+b\mathrm{i}:a,b\in\mathbb{Z}\}$，$N(a+b\mathrm{i})=a^2+b^2$。证明 $\mathbb{Z}[\mathrm{i}]$ 是欧氏环，从而是唯一分解环；并写出 $2$ 与 $5$ 在 $\mathbb{Z}[\mathrm{i}]$ 中的分解。`,
      hints: [
        String.raw`对 $\alpha,\beta\in\mathbb{Z}[\mathrm{i}]$，$\beta\neq0$，有 $\frac{\alpha}{\beta}=\frac{\alpha\bar\beta}{N(\beta)}=x+y\mathrm{i}$，其中 $x,y\in\mathbb{Q}$。`,
        String.raw`取整数 $m,n$ 使 $|x-m|\le\frac12,\ |y-n|\le\frac12$，令 $q=m+n\mathrm{i}$，$r=\alpha-q\beta$；估计 $N(r)=N(\beta)\left[(x-m)^2+(y-n)^2\right]\le\frac12N(\beta)<N(\beta)$。`,
      ],
      steps: [
        { text: String.raw`说明 $N(\alpha\beta)=N(\alpha)N(\beta)$，且 $\alpha/\beta=x+y\mathrm{i}\in\mathbb{Q}(\mathrm{i})$（$x,y\in\mathbb{Q}$）`, points: 5 },
        { text: String.raw`取最近整数 $m,n$，令 $q=m+n\mathrm{i},\ r=\alpha-q\beta\in\mathbb{Z}[\mathrm{i}]$，并估计 $N(r)\le\frac12N(\beta)<N(\beta)$`, points: 7 },
        { text: String.raw`故 $\mathbb{Z}[\mathrm{i}]$ 是欧氏环，从而是主理想环、唯一分解环`, points: 4 },
        { text: String.raw`$2=-\mathrm{i}(1+\mathrm{i})^2$，$5=(2+\mathrm{i})(2-\mathrm{i})$；$1+\mathrm{i},2\pm\mathrm{i}$ 的范数 $2,5$ 为素数，故不可约`, points: 4 },
      ],
      answer: String.raw`对 $\alpha=a+b\mathrm{i},\ \beta=c+d\mathrm{i}\in\mathbb{Z}[\mathrm{i}]$，有 $N(\alpha\beta)=|\alpha\beta|^2=|\alpha|^2|\beta|^2=N(\alpha)N(\beta)$。设 $\beta\neq0$，则
$$\frac{\alpha}{\beta}=\frac{\alpha\overline{\beta}}{\beta\overline{\beta}}=\frac{\alpha\overline{\beta}}{N(\beta)}=x+y\mathrm{i},\qquad x,y\in\mathbb{Q}.$$
取整数 $m,n$ 使 $|x-m|\le\frac12$，$|y-n|\le\frac12$，令 $q=m+n\mathrm{i}\in\mathbb{Z}[\mathrm{i}]$，$r=\alpha-q\beta$。则 $r\in\mathbb{Z}[\mathrm{i}]$ 且
$$r=\beta\left(\frac{\alpha}{\beta}-q\right)=\beta\bigl[(x-m)+(y-n)\mathrm{i}\bigr],$$
所以
$$N(r)=N(\beta)\left[(x-m)^2+(y-n)^2\right]\le N(\beta)\left(\frac14+\frac14\right)=\frac12N(\beta)<N(\beta).$$
因此 $\mathbb{Z}[\mathrm{i}]$ 是以 $N$ 为欧氏函数的欧氏环，从而是主理想环，也是唯一分解环。

分解：
$$2=-\mathrm{i}(1+\mathrm{i})^2,\qquad 5=(2+\mathrm{i})(2-\mathrm{i}).$$
$1+\mathrm{i}$ 的范数为 $2$，$2\pm\mathrm{i}$ 的范数均为 $5$。若 $N(\alpha)$ 为素数且 $\alpha=\beta\gamma$，则 $N(\beta)N(\gamma)$ 为素数，故 $N(\beta)=1$ 或 $N(\gamma)=1$，即 $\alpha$ 不可约。因此 $1+\mathrm{i}$、$2\pm\mathrm{i}$ 都是不可约元（素元）。`,
      explanation: String.raw`$\mathbb{Z}[\mathrm{i}]$ 的单位（范数为 $1$ 的元）是 $\pm1,\pm\mathrm{i}$；$2$ 在 $\mathbb{Z}[\mathrm{i}]$ 中不再是素元（$2=-\mathrm{i}(1+\mathrm{i})^2$），而 $5$ 分裂为 $(2+\mathrm{i})(2-\mathrm{i})$。`,
    },
    {
      id: "jds-e14",
      subject: "近世代数",
      chapter: "第三章 环与域",
      source: "刘绍学《近世代数基础》第二版 第三章 §3.5.4 多项式环的整除理论（不可约性判别）",
      type: "essay",
      difficulty: 1,
      question: String.raw`利用 Eisenstein（艾森斯坦）判别法证明 $f(x)=x^5-4x+2$ 在有理数域 $\mathbb{Q}$ 上不可约。`,
      hints: [
        String.raw`Eisenstein 判别法：设 $f(x)=a_nx^n+\cdots+a_1x+a_0\in\mathbb{Z}[x]$，若存在素数 $p$ 使 $p\nmid a_n$，$p\mid a_i\ (0\le i\le n-1)$，$p^2\nmid a_0$，则 $f$ 在 $\mathbb{Z}[x]$ 中不可约。`,
        String.raw`取 $p=2$，检查 $f(x)=x^5+0x^4+0x^3+0x^2-4x+2$ 的各系数；再用 Gauss 引理把 $\mathbb{Z}[x]$ 中的不可约性提升到 $\mathbb{Q}[x]$。`,
      ],
      steps: [
        { text: String.raw`取素数 $p=2$，写出 $f(x)=x^5+0\cdot x^4+0\cdot x^3+0\cdot x^2-4x+2$`, points: 5 },
        { text: String.raw`验证：$2\nmid1$；$2\mid0,0,0,-4,2$；$4\nmid2$，满足 Eisenstein 判别法条件，故 $f$ 在 $\mathbb{Z}[x]$ 中不可约`, points: 8 },
        { text: String.raw`$f$ 是本原多项式，由 Gauss 引理，$f$ 在 $\mathbb{Z}[x]$ 中不可约 $\Rightarrow$ 在 $\mathbb{Q}[x]$ 中不可约`, points: 4 },
        { text: String.raw`结论：$x^5-4x+2$ 在 $\mathbb{Q}$ 上不可约`, points: 3 },
      ],
      answer: String.raw`写出
$$f(x)=x^5+0\cdot x^4+0\cdot x^3+0\cdot x^2-4x+2.$$
取素数 $p=2$，则：
- 首项系数 $1$ 不被 $2$ 整除；
- 其余各项系数 $0,0,0,-4,2$ 都被 $2$ 整除；
- 常数项 $2$ 不被 $2^2=4$ 整除。

由 Eisenstein 判别法，$f(x)$ 在 $\mathbb{Z}[x]$ 中不可约。又 $f$ 的首项系数为 $1$，是本原多项式，由 Gauss 引理，$f(x)$ 在 $\mathbb{Q}[x]$ 中也不可约。综上，$f(x)=x^5-4x+2$ 在有理数域 $\mathbb{Q}$ 上不可约。`,
      explanation: String.raw`应用 Eisenstein 判别法的关键是选对素数 $p$：$p$ 要整除除首项外的所有系数，但 $p^2$ 不整除常数项。若平移后（如 $f(x+1)$）才能用，也说明原多项式在 $\mathbb{Q}$ 上不可约。`,
    },
    {
      id: "jds-e15",
      subject: "近世代数",
      chapter: "第四章 多项式的分裂域",
      source: "刘绍学《近世代数基础》第二版 第四章 §4.1 域（扩域、代数扩域与极小多项式）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $\alpha=\sqrt2+\sqrt3$。求 $\alpha$ 在 $\mathbb{Q}$ 上的极小多项式，并求扩域次数 $[\mathbb{Q}(\alpha):\mathbb{Q}]$。`,
      hints: [
        String.raw`先算 $\alpha^2=5+2\sqrt6$，移项平方消去根号得 $\alpha$ 满足的多项式。`,
        String.raw`注意 $\frac1\alpha=\frac1{\sqrt2+\sqrt3}=\sqrt3-\sqrt2$，于是 $\sqrt2=\frac{\alpha-\alpha^{-1}}2$、$\sqrt3=\frac{\alpha+\alpha^{-1}}2\in\mathbb{Q}(\alpha)$，故 $\mathbb{Q}(\alpha)=\mathbb{Q}(\sqrt2,\sqrt3)$。`,
      ],
      steps: [
        { text: String.raw`由 $\alpha^2=5+2\sqrt6$ 得 $(\alpha^2-5)^2=24$，即 $\alpha^4-10\alpha^2+1=0$`, points: 5 },
        { text: String.raw`证明 $\mathbb{Q}(\alpha)=\mathbb{Q}(\sqrt2,\sqrt3)$：$\frac1\alpha=\sqrt3-\sqrt2$，故 $\sqrt2,\sqrt3\in\mathbb{Q}(\alpha)$；反向显然`, points: 6 },
        { text: String.raw`求 $[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}]=2\cdot2=4$：$\sqrt3\notin\mathbb{Q}(\sqrt2)$（设 $\sqrt3=a+b\sqrt2$ 推出矛盾）`, points: 5 },
        { text: String.raw`故 $[\mathbb{Q}(\alpha):\mathbb{Q}]=4$，而 $x^4-10x^2+1$ 是 $4$ 次首一且以 $\alpha$ 为根的多项式，所以它就是极小多项式`, points: 4 },
      ],
      answer: String.raw`由 $\alpha=\sqrt2+\sqrt3$ 得 $\alpha^2=5+2\sqrt6$，于是 $(\alpha^2-5)^2=24$，即
$$\alpha^4-10\alpha^2+1=0.$$
记 $g(x)=x^4-10x^2+1$。又
$$\frac1\alpha=\frac{\sqrt3-\sqrt2}{(\sqrt3+\sqrt2)(\sqrt3-\sqrt2)}=\sqrt3-\sqrt2,$$
所以
$$\sqrt2=\frac{\alpha-\alpha^{-1}}2\in\mathbb{Q}(\alpha),\qquad \sqrt3=\frac{\alpha+\alpha^{-1}}2\in\mathbb{Q}(\alpha),$$
从而 $\mathbb{Q}(\sqrt2,\sqrt3)\subseteq\mathbb{Q}(\alpha)$；另一方面 $\alpha=\sqrt2+\sqrt3\in\mathbb{Q}(\sqrt2,\sqrt3)$，故 $\mathbb{Q}(\alpha)=\mathbb{Q}(\sqrt2,\sqrt3)$。

下面计算 $[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}]$。$\sqrt2$ 在 $\mathbb{Q}$ 上的极小多项式为 $x^2-2$（Eisenstein 取 $p=2$ 可证不可约），故 $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$。又 $\sqrt3\notin\mathbb{Q}(\sqrt2)$：若 $\sqrt3=a+b\sqrt2$（$a,b\in\mathbb{Q}$），平方得 $3=a^2+2b^2+2ab\sqrt2$，故 $ab=0$；$b=0$ 时 $\sqrt3=a\in\mathbb{Q}$ 矛盾，$a=0$ 时 $3=2b^2$，即 $b^2=\frac32$ 在 $\mathbb{Q}$ 中无解（$b\in\mathbb{Q}\Rightarrow b^2$ 的分子分母均为平方数，而 $\frac32$ 不是）。所以 $x^2-3$ 在 $\mathbb{Q}(\sqrt2)$ 上不可约，$[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}(\sqrt2)]=2$。由次数公式
$$[\mathbb{Q}(\alpha):\mathbb{Q}]=[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}]=2\times2=4.$$
$g(x)=x^4-10x^2+1$ 是首一多项式，$g(\alpha)=0$，且 $[\mathbb{Q}(\alpha):\mathbb{Q}]=\deg g=4$，所以 $g$ 就是 $\alpha$ 在 $\mathbb{Q}$ 上的极小多项式。`,
      explanation: String.raw`求 $\sqrt a+\sqrt b$ 型元素的极小多项式：先平方移项再平方消根号；证明“次数等于多项式次数”即可断定该多项式不可约且为极小多项式。`,
    },
    {
      id: "jds-e16",
      subject: "近世代数",
      chapter: "第四章 多项式的分裂域",
      source: "刘绍学《近世代数基础》第二版 第四章 §4.5 尺规作图不能问题",
      type: "essay",
      difficulty: 2,
      question: String.raw`利用域扩张的次数证明：只用直尺和圆规不能三等分任意角（特别地，不能三等分 $60^\circ$ 角）。`,
      hints: [
        String.raw`尺规可作出的点：从 $\mathbb{Q}$ 出发，坐标属于由若干次二次扩张得到的域，因此每个可作点的坐标在 $\mathbb{Q}$ 上的扩域次数是 $2$ 的幂（从而极小多项式次数是 $2$ 的幂）。`,
        String.raw`若能三等分 $60^\circ$，则 $c=\cos20^\circ$ 可作。由 $\cos3\theta=4\cos^3\theta-3\cos\theta$ 得 $8c^3-6c-1=0$；用有理根判别法证明 $8x^3-6x-1$ 在 $\mathbb{Q}$ 上不可约。`,
      ],
      steps: [
        { text: String.raw`说明尺规可作点的坐标都落在由 $\mathbb{Q}$ 经有限次二次扩张得到的域中，故其在 $\mathbb{Q}$ 上的极小多项式次数为 $2$ 的幂`, points: 4 },
        { text: String.raw`若 $60^\circ$ 可三等分，则 $c=\cos20^\circ$ 可作；由 $\cos60^\circ=\frac12=4c^3-3c$ 得 $8c^3-6c-1=0$`, points: 6 },
        { text: String.raw`证明 $f(x)=8x^3-6x-1$ 在 $\mathbb{Q}$ 上不可约：有理根只可能是 $\pm1,\pm\frac12,\pm\frac14,\pm\frac18$，逐一验证均不是根，三次多项式无有理根故不可约`, points: 6 },
        { text: String.raw`于是 $[\mathbb{Q}(c):\mathbb{Q}]=3$，不是 $2$ 的幂，矛盾；故 $60^\circ$ 角（从而任意角）不能三等分`, points: 4 },
      ],
      answer: String.raw`(1) 尺规作图的代数刻画：在平面上取定坐标原点 $O$ 和单位点 $(1,0)$ 后，每一步尺规作图得到的新点，其坐标都可由上一步涉及的坐标经过有理运算和开平方得到。因此，任一可作点的坐标 $\alpha$ 都含在某个域扩张链
$$\mathbb{Q}=F_0\subset F_1\subset\cdots\subset F_m,\qquad [F_i:F_{i-1}]=2$$
的顶层域 $F_m$ 中。于是 $[F_m:\mathbb{Q}]=2^m$，而 $\mathbb{Q}(\alpha)\subseteq F_m$ 给出 $[\mathbb{Q}(\alpha):\mathbb{Q}]\mid 2^m$，特别地 $\alpha$ 的极小多项式次数是 $2$ 的幂。

(2) 假设 $60^\circ$ 角能用尺规三等分，则 $20^\circ$ 角可作，单位圆上对应点的横坐标 $c=\cos20^\circ$ 是可作数。由三倍角公式
$$\cos60^\circ=\frac12=4\cos^320^\circ-3\cos20^\circ,$$
得 $c$ 满足 $8c^3-6c-1=0$。

(3) 设 $f(x)=8x^3-6x-1$。若有有理根 $\frac pq$（$\gcd(p,q)=1$），则 $p\mid1,\ q\mid8$，故根只可能是
$$\pm1,\ \pm\frac12,\ \pm\frac14,\ \pm\frac18.$$
逐一验证：$f(1)=1$，$f(-1)=-3$，$f\left(\frac12\right)=-3$，$f\left(-\frac12\right)=1$，$f\left(\frac14\right)=-\frac{19}{8}$，$f\left(-\frac14\right)=\frac38$，$f\left(\frac18\right)=-\frac{111}{64}$，$f\left(-\frac18\right)=-\frac{17}{64}$，均不为零。三次多项式在 $\mathbb{Q}$ 上不可约当且仅当没有有理根，所以 $f$ 在 $\mathbb{Q}$ 上不可约。又 $c$ 的极小多项式必与 $f$ 相伴，故
$$[\mathbb{Q}(c):\mathbb{Q}]=\deg f=3,$$
不是 $2$ 的幂，与 (1) 矛盾。因此 $60^\circ$ 角不能用尺规三等分，任意角三等分一般也不可能。`,
      explanation: String.raw`三大尺规作图不可能问题：三等分任意角（$3$ 次）、倍立方（$\sqrt[3]2$，$3$ 次）、化圆为方（$\pi$ 超越）。证明模式都是“可作数 $\Rightarrow$ 极小多项式次数为 $2$ 的幂”。`,
    },
    {
      id: "jds-e17",
      subject: "近世代数",
      chapter: "第四章 多项式的分裂域",
      source: "刘绍学《近世代数基础》第二版 第四章 §4.3 有限域（存在性与结构）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $p$ 是素数，$f(x)\in\mathbb{F}_p[x]$ 是 $n$ 次不可约多项式。证明 $F=\mathbb{F}_p[x]/(f(x))$ 是一个含 $p^n$ 个元素的域。`,
      hints: [
        String.raw`$\mathbb{F}_p$ 是域，故 $\mathbb{F}_p[x]$ 是主理想环；用 $f$ 不可约证明理想 $(f)$ 极大。`,
        String.raw`由“极大理想 $\Leftrightarrow$ 商环是域”得 $F$ 是域；再用带余除法证明每个陪集有唯一次数 $<n$ 的代表元。`,
      ],
      steps: [
        { text: String.raw`先说明 $\mathbb{F}_p[x]$ 是主理想环，$f$ 不可约推出 $(f)$ 是极大理想：若 $(f)\subsetneq J=(g)$，则 $g\mid f$ 且 $g$ 非单位，矛盾`, points: 6 },
        { text: String.raw`由“极大理想 $\Leftrightarrow$ 商环是域”得 $F=\mathbb{F}_p[x]/(f)$ 是域（且特征为 $p$，含子域 $\mathbb{F}_p$）`, points: 5 },
        { text: String.raw`任一陪集 $h+(f)$：作带余除法 $h=qf+r$（$\deg r<n$），则 $h+(f)=r+(f)$`, points: 5 },
        { text: String.raw`唯一性：若 $r_1-r_2\in(f)$ 且 $\deg(r_1-r_2)<n=\deg f$，则 $r_1=r_2$；次数 $<n$ 的多项式共 $p^n$ 个，故 $|F|=p^n$`, points: 4 },
      ],
      answer: String.raw`因为 $\mathbb{F}_p$ 是域，所以 $\mathbb{F}_p[x]$ 是主理想环，每个理想都形如 $(g(x))$。设 $J$ 是理想且 $(f)\subsetneq J=(g)$。则 $g\mid f$，记 $f=gh$。由 $J\neq(f)$ 知 $h$ 不是常数（否则 $g$ 与 $f$ 相伴，$J=(f)$）。又 $f$ 不可约，故 $g$ 必为非零常数，即 $(g)=\mathbb{F}_p[x]$。因此 $(f)$ 是极大理想。由“极大理想 $\Leftrightarrow$ 商环是域”，
$$F=\mathbb{F}_p[x]/(f)$$
是域。

再数元素个数。任取 $h(x)\in\mathbb{F}_p[x]$，由带余除法写 $h=qf+r$，其中 $\deg r<n$（或 $r=0$），于是 $h+(f)=r+(f)$，即每个陪集都有次数小于 $n$ 的代表元。若 $r_1,r_2$ 的次数都小于 $n$ 且 $r_1+(f)=r_2+(f)$，则 $r_1-r_2\in(f)$，故 $f\mid r_1-r_2$；但 $\deg(r_1-r_2)<n=\deg f$，只能 $r_1=r_2$。因此代表元唯一。次数 $<n$ 的多项式共有
$$p\cdot p\cdots p=p^n$$
个（$n$ 个系数各有 $p$ 种选择），所以 $|F|=p^n$。`,
      explanation: String.raw`取 $p=2$、$f(x)=x^2+x+1\in\mathbb{F}_2[x]$，得含 $4$ 个元素的有限域 $\mathbb{F}_4\cong\mathbb{F}_2[x]/(x^2+x+1)$，这说明“有限域的元素个数不一定是素数”。`,
    },

    /* ======================= 微分几何（梅向明、黄敬之《微分几何》第五版） ======================= */
    {
      id: "dg-e01",
      subject: "微分几何",
      chapter: "第一章 曲线论",
      source: "梅向明、黄敬之《微分几何》第五版 第一章 §3.3 空间曲线的曲率、挠率和伏雷内公式",
      type: "essay",
      difficulty: 1,
      question: String.raw`求圆柱螺旋线 $r(t)=(a\cos t,\ a\sin t,\ bt)$（$a>0,\ b\neq0$）的曲率 $\kappa$ 与挠率 $\tau$。`,
      hints: [
        String.raw`先求导：$r'=(-a\sin t,\ a\cos t,\ b)$，$r''=(-a\cos t,\ -a\sin t,\ 0)$，$r'''=(a\sin t,\ -a\cos t,\ 0)$。`,
        String.raw`用一般参数公式：$\kappa=\dfrac{|r'\times r''|}{|r'|^3}$，$\tau=\dfrac{(r',r'',r''')}{|r'\times r''|^2}$，其中 $(r',r'',r''')=(r'\times r'')\cdot r'''$。`,
      ],
      steps: [
        { text: String.raw`求导得 $r',r'',r'''$，并算得 $|r'|=\sqrt{a^2+b^2}$`, points: 6 },
        { text: String.raw`计算 $r'\times r''=(ab\sin t,\ -ab\cos t,\ a^2)$，$|r'\times r''|^2=a^2(a^2+b^2)$`, points: 6 },
        { text: String.raw`代入曲率公式得 $\kappa=\dfrac{a}{a^2+b^2}$`, points: 4 },
        { text: String.raw`$(r',r'',r''')=(r'\times r'')\cdot r'''=a^2b$，代入挠率公式得 $\tau=\dfrac{b}{a^2+b^2}$`, points: 4 },
      ],
      answer: String.raw`对 $r(t)=(a\cos t,\ a\sin t,\ bt)$ 求导：
$$r'=(-a\sin t,\ a\cos t,\ b),\quad r''=(-a\cos t,\ -a\sin t,\ 0),\quad r'''=(a\sin t,\ -a\cos t,\ 0),$$
且 $|r'|=\sqrt{a^2\sin^2t+a^2\cos^2t+b^2}=\sqrt{a^2+b^2}$。计算叉积
$$r'\times r''=\begin{vmatrix}\mathrm{i}&\mathrm{j}&\mathrm{k}\\-a\sin t&a\cos t&b\\-a\cos t&-a\sin t&0\end{vmatrix}=(ab\sin t,\ -ab\cos t,\ a^2),$$
所以 $|r'\times r''|^2=a^2b^2(\sin^2t+\cos^2t)+a^4=a^2(a^2+b^2)$。于是
$$\kappa=\frac{|r'\times r''|}{|r'|^3}=\frac{a\sqrt{a^2+b^2}}{(a^2+b^2)^{3/2}}=\frac{a}{a^2+b^2}.$$
又混合积
$$(r',r'',r''')=(r'\times r'')\cdot r'''=ab\sin t\cdot a\sin t+(-ab\cos t)(-a\cos t)+a^2\cdot0=a^2b,$$
所以
$$\tau=\frac{(r',r'',r''')}{|r'\times r''|^2}=\frac{a^2b}{a^2(a^2+b^2)}=\frac{b}{a^2+b^2}.$$
即螺旋线的曲率与挠率都是常数。`,
      explanation: String.raw`圆柱螺旋线是“曲率、挠率均为常数”的典型曲线；$b=0$ 时退化为圆（$\tau=0$，$\kappa=1/a$），$a\to0$ 时挠率 $\to1/b$（$b\neq0$）。`,
    },
    {
      id: "dg-e02",
      subject: "微分几何",
      chapter: "第一章 曲线论",
      source: "梅向明、黄敬之《微分几何》第五版 第一章 §3.2 空间曲线的基本三棱形、§3.3 伏雷内公式",
      type: "essay",
      difficulty: 2,
      question: String.raw`设圆柱螺旋线 $r(t)=(a\cos t,\ a\sin t,\ bt)$（$a>0,\ b\neq0$）。证明：$\mathrm{(1)}$ 它的切线与 $z$ 轴成定角；$\mathrm{(2)}$ 它的主法线总与 $z$ 轴垂直。`,
      hints: [
        String.raw`$z$ 轴方向向量为 $\mathbf{k}=(0,0,1)$。切线方向 $T=\frac{r'}{|r'|}$，$T\cdot\mathbf{k}$ 为定角余弦。`,
        String.raw`先算 $r'\times r''$ 得副法向量 $B$，再由 $N=B\times T$ 求主法向量；或直接对 $T\cdot T=1$ 求导得 $N\parallel T'$，验证 $T'\cdot\mathbf{k}=0$。`,
      ],
      steps: [
        { text: String.raw`$T=\dfrac{r'}{|r'|}=\dfrac{(-a\sin t,\ a\cos t,\ b)}{\sqrt{a^2+b^2}}$`, points: 5 },
        { text: String.raw`$T\cdot\mathbf{k}=\dfrac{b}{\sqrt{a^2+b^2}}$ 为常数，故切线与 $z$ 轴成定角`, points: 4 },
        { text: String.raw`$r'\times r''=(ab\sin t,\ -ab\cos t,\ a^2)$，$B=\dfrac{(b\sin t,\ -b\cos t,\ a)}{\sqrt{a^2+b^2}}$`, points: 5 },
        { text: String.raw`$N=B\times T=(-\cos t,\ -\sin t,\ 0)$，故 $N\cdot\mathbf{k}=0$，主法线与 $z$ 轴垂直`, points: 6 },
      ],
      answer: String.raw`(1) $z$ 轴的单位方向向量为 $\mathbf{k}=(0,0,1)$。由 $|r'|=\sqrt{a^2+b^2}$ 得单位切向量
$$T=\frac{r'}{|r'|}=\frac{(-a\sin t,\ a\cos t,\ b)}{\sqrt{a^2+b^2}},$$
于是
$$T\cdot\mathbf{k}=\frac{b}{\sqrt{a^2+b^2}}$$
为常数。即切线与 $z$ 轴的夹角 $\theta$ 满足 $\cos\theta=\frac{b}{\sqrt{a^2+b^2}}$，是定角。

(2) 由 dg-e01 的计算，$r'\times r''=(ab\sin t,\ -ab\cos t,\ a^2)$，故单位副法向量
$$B=\frac{r'\times r''}{|r'\times r''|}=\frac{(b\sin t,\ -b\cos t,\ a)}{\sqrt{a^2+b^2}}.$$
于是主法向量
$$N=B\times T=\frac{1}{a^2+b^2}\begin{vmatrix}\mathrm{i}&\mathrm{j}&\mathrm{k}\\b\sin t&-b\cos t&a\\-a\sin t&a\cos t&b\end{vmatrix}=(-\cos t,\ -\sin t,\ 0).$$
（也可由 $T'=(-a\cos t,-a\sin t,0)$ 与 $N$ 同向直接看出。）因此 $N\cdot\mathbf{k}=0$，即螺旋线的主法线总与 $z$ 轴垂直（且指向 $z$ 轴）。`,
      explanation: String.raw`由 $T\cdot\mathbf{k}=$ 常数可推出 $N\cdot\mathbf{k}=0$：对 $T\cdot\mathbf{k}=c$ 关于弧长求导得 $\kappa N\cdot\mathbf{k}=0$。`,
    },
    {
      id: "dg-e03",
      subject: "微分几何",
      chapter: "第一章 曲线论",
      source: "梅向明、黄敬之《微分几何》第五版 第一章 §3.6 一般螺线",
      type: "essay",
      difficulty: 3,
      question: String.raw`设 $r(s)$ 是弧长参数化的正则曲线，曲率 $\kappa(s)>0$。证明 Lancret 定理：$r(s)$ 是一般螺旋线（即切线与某个固定方向的夹角为定角）当且仅当 $\dfrac{\tau(s)}{\kappa(s)}$ 为常数。`,
      hints: [
        String.raw`必要性：设 $T\cdot\mathbf{e}=\cos\theta$ 为常数。对弧长 $s$ 求导，依次得到 $N\cdot\mathbf{e}=0$、$(-\kappa T+\tau B)\cdot\mathbf{e}=0$，再用 $T\cdot\mathbf{e}=\cos\theta$、$B\cdot\mathbf{e}=\pm\sin\theta$。`,
        String.raw`充分性：若 $\tau=\lambda\kappa$（$\lambda$ 为常数），令 $\mathbf{e}=\frac{\lambda T+B}{\sqrt{1+\lambda^2}}$，利用 Frenet 公式验证 $\mathbf{e}'=0$，即 $\mathbf{e}$ 为常向量。`,
      ],
      steps: [
        { text: String.raw`必要性：$T\cdot\mathbf{e}=c$ 求导得 $\kappa N\cdot\mathbf{e}=0\Rightarrow N\cdot\mathbf{e}=0$；再求导得 $(-\kappa T+\tau B)\cdot\mathbf{e}=0$`, points: 7 },
        { text: String.raw`由 $T\cdot\mathbf{e}=c$ 及 $B\cdot\mathbf{e}=\pm\sqrt{1-c^2}\neq0$（一般螺旋线非直线、非平面曲线情形）得 $\tau/\kappa=T\cdot\mathbf{e}/(B\cdot\mathbf{e})=$ 常数`, points: 5 },
        { text: String.raw`充分性：设 $\tau=\lambda\kappa$，取 $\mathbf{e}=\dfrac{\lambda T+B}{\sqrt{1+\lambda^2}}$，则 $\mathbf{e}'=\dfrac{\lambda\kappa N-\tau N}{\sqrt{1+\lambda^2}}=0$，$\mathbf{e}$ 为常向量`, points: 5 },
        { text: String.raw`$T\cdot\mathbf{e}=\dfrac{\lambda}{\sqrt{1+\lambda^2}}$ 为常数，故切线与固定方向 $\mathbf{e}$ 成定角`, points: 3 },
      ],
      answer: String.raw`用 Frenet 公式 $T'=\kappa N$，$N'=-\kappa T+\tau B$，$B'=-\tau N$（撇表示对弧长 $s$ 求导）。

(1) 必要性：设存在单位常向量 $\mathbf{e}$ 使 $T(s)\cdot\mathbf{e}=\cos\theta$ 为常数。求导得 $\kappa N\cdot\mathbf{e}=0$，因 $\kappa>0$，故 $N\cdot\mathbf{e}=0$。再求导得 $(-\kappa T+\tau B)\cdot\mathbf{e}=0$，即
$$\tau(B\cdot\mathbf{e})=\kappa(T\cdot\mathbf{e}).$$
若曲线非直线、非平面曲线（即 $\tau\neq0$，$T\cdot\mathbf{e}\neq0$），则 $B\cdot\mathbf{e}=\pm\sqrt{1-(T\cdot\mathbf{e})^2}\neq0$，且 $T\cdot\mathbf{e}\cdot(B\cdot\mathbf{e})$ 都是常数，因此
$$\frac{\tau}{\kappa}=\frac{T\cdot\mathbf{e}}{B\cdot\mathbf{e}}=\text{常数}.$$
（平面曲线 $\tau=0$ 时 $\tau/\kappa=0$ 也是常数；直线 $\kappa=0$ 不在讨论范围，且任何直线都可作为沿其自身方向的螺旋线。）

(2) 充分性：设 $\tau(s)=\lambda\kappa(s)$，$\lambda$ 为常数。令
$$\mathbf{e}=\frac{\lambda T+B}{\sqrt{1+\lambda^2}}.$$
因为 $T\perp B$ 且均为单位向量，$\mathbf{e}$ 是单位向量。利用 Frenet 公式，
$$\mathbf{e}'=\frac{\lambda T'+B'}{\sqrt{1+\lambda^2}}=\frac{\lambda\kappa N-\tau N}{\sqrt{1+\lambda^2}}=\frac{(\lambda\kappa-\tau)N}{\sqrt{1+\lambda^2}}=0,$$
所以 $\mathbf{e}$ 是常向量。又
$$T\cdot\mathbf{e}=\frac{\lambda}{\sqrt{1+\lambda^2}}$$
为常数，即切线与固定方向 $\mathbf{e}$ 成定角，曲线是一般螺旋线。`,
      explanation: String.raw`$\tau/\kappa=$ 常数是一般螺旋线的特征；平面曲线（$\tau\equiv0$）可看作“定角为 $90^\circ$”的特殊螺旋线，圆柱螺旋线（$\kappa,\tau$ 均为常数）是其特例。`,
    },
    {
      id: "dg-e04",
      subject: "微分几何",
      chapter: "第一章 曲线论",
      source: "梅向明、黄敬之《微分几何》第五版 第一章 §3.2–§3.3 空间曲线的基本三棱形与伏雷内公式",
      type: "essay",
      difficulty: 2,
      question: String.raw`设曲线 $r(t)=(t,\ t^2,\ t^3)$。求在 $t=1$ 处：(1) 曲率 $\kappa$ 与挠率 $\tau$；(2) 单位切向量 $T$、主法向量 $N$、副法向量 $B$；(3) 密切平面、法平面与从切平面的方程。`,
      hints: [
        String.raw`$r'(1)=(1,2,3)$，$r''(1)=(0,2,6)$，$r'''(1)=(0,0,6)$；$\kappa=\frac{|r'\times r''|}{|r'|^3}$，$\tau=\frac{(r',r'',r''')}{|r'\times r''|^2}$。`,
        String.raw`$T=\frac{r'}{|r'|}$，$B=\frac{r'\times r''}{|r'\times r''|}$，$N=B\times T$。密切平面以 $B$ 为法向量，法平面以 $T$ 为法向量，从切平面以 $N$ 为法向量。`,
      ],
      steps: [
        { text: String.raw`求导代入 $t=1$：$r'=(1,2,3)$，$r''=(0,2,6)$，$r'''=(0,0,6)$，$|r'|=\sqrt{14}$，$r'\times r''=(6,-6,2)$，$|r'\times r''|=2\sqrt{19}$`, points: 4 },
        { text: String.raw`$\kappa=\dfrac{|r'\times r''|}{|r'|^3}=\dfrac{2\sqrt{19}}{14\sqrt{14}}=\dfrac{\sqrt{19}}{7\sqrt{14}}$`, points: 3 },
        { text: String.raw`$(r',r'',r''')=12$，$\tau=\dfrac{12}{76}=\dfrac{3}{19}$`, points: 3 },
        { text: String.raw`$T=\dfrac{(1,2,3)}{\sqrt{14}}$，$B=\dfrac{(3,-3,1)}{\sqrt{19}}$，$N=B\times T=\dfrac{(-11,-8,9)}{\sqrt{266}}$`, points: 6 },
        { text: String.raw`密切平面 $3x-3y+z-1=0$；法平面 $x+2y+3z-6=0$；从切平面 $11x+8y-9z-10=0$`, points: 4 },
      ],
      answer: String.raw`$r'(t)=(1,2t,3t^2)$，$r''(t)=(0,2,6t)$，$r'''(t)=(0,0,6)$。在 $t=1$ 处：
$$r=(1,1,1),\quad r'=(1,2,3),\quad r''=(0,2,6),\quad r'''=(0,0,6),$$
$|r'|=\sqrt{1+4+9}=\sqrt{14}$，且
$$r'\times r''=\begin{vmatrix}\mathrm{i}&\mathrm{j}&\mathrm{k}\\1&2&3\\0&2&6\end{vmatrix}=(12-6,\ 0-6,\ 2-0)=(6,-6,2),$$
$|r'\times r''|=\sqrt{36+36+4}=\sqrt{76}=2\sqrt{19}$。

(1) $\displaystyle\kappa=\frac{|r'\times r''|}{|r'|^3}=\frac{2\sqrt{19}}{(\sqrt{14})^3}=\frac{2\sqrt{19}}{14\sqrt{14}}=\frac{\sqrt{19}}{7\sqrt{14}}$；又 $(r',r'',r''')=(r'\times r'')\cdot r'''=(6,-6,2)\cdot(0,0,6)=12$，故
$$\tau=\frac{(r',r'',r''')}{|r'\times r''|^2}=\frac{12}{76}=\frac{3}{19}.$$

(2) 单位切向量与副法向量：
$$T=\frac{r'}{|r'|}=\frac{(1,2,3)}{\sqrt{14}},\qquad B=\frac{r'\times r''}{|r'\times r''|}=\frac{(3,-3,1)}{\sqrt{19}}.$$
主法向量
$$N=B\times T=\frac{1}{\sqrt{19\cdot14}}\begin{vmatrix}\mathrm{i}&\mathrm{j}&\mathrm{k}\\3&-3&1\\1&2&3\end{vmatrix}=\frac{(-9-2,\ -(9-1),\ 6+3)}{\sqrt{266}}=\frac{(-11,-8,9)}{\sqrt{266}}.$$

(3) 过点 $(1,1,1)$，以 $B\parallel(3,-3,1)$ 为法向量得密切平面
$$3(x-1)-3(y-1)+(z-1)=0\iff 3x-3y+z-1=0.$$
以 $T\parallel(1,2,3)$ 为法向量得法平面
$$(x-1)+2(y-1)+3(z-1)=0\iff x+2y+3z-6=0.$$
以 $N\parallel(-11,-8,9)$ 为法向量得从切平面
$$-11(x-1)-8(y-1)+9(z-1)=0\iff 11x+8y-9z-10=0.$$`,
      explanation: String.raw`基本三面形：密切平面（$T,N$ 张成，法向量 $B$）、法平面（$N,B$ 张成，法向量 $T$）、从切平面（$T,B$ 张成，法向量 $N$）。计算时先把方向向量算准，再点法式写平面。`,
    },

    {
      id: "dg-e05",
      subject: "微分几何",
      chapter: "第一章 曲线论",
      source: "梅向明、黄敬之《微分几何》第五版 第一章 §3.3 空间曲线的曲率、挠率（平面曲线情形）",
      type: "essay",
      difficulty: 1,
      question: String.raw`求摆线（旋轮线）$r(t)=(a(t-\sin t),\ a(1-\cos t))$（$a>0$）在 $0<t<2\pi$ 上的曲率 $\kappa$ 与曲率半径 $\rho$，并指出曲率最大的点。`,
      hints: [
        String.raw`$x'=a(1-\cos t)$，$y'=a\sin t$，用半角公式化简速率 $\sqrt{x'^2+y'^2}=2a\sin\frac t2$。`,
        String.raw`平面曲线曲率 $\kappa=\frac{|x'y''-y'x''|}{(x'^2+y'^2)^{3/2}}$，曲率半径 $\rho=\frac1\kappa$。`,
      ],
      steps: [
        { text: String.raw`求导：$x'=a(1-\cos t)$，$y'=a\sin t$，速率 $\sqrt{x'^2+y'^2}=2a\sin\frac t2$`, points: 5 },
        { text: String.raw`$x''=a\sin t$，$y''=a\cos t$，$x'y''-y'x''=a^2(\cos t-1)=-2a^2\sin^2\frac t2$`, points: 5 },
        { text: String.raw`代入公式得 $\kappa=\dfrac{1}{4a\sin(t/2)}$`, points: 5 },
        { text: String.raw`曲率半径 $\rho=4a\sin\frac t2$，在 $t=\pi$（拱顶）处 $\rho$ 最大为 $4a$、曲率最小为 $\frac{1}{4a}$；$t\to0^+,2\pi^-$ 时 $\kappa\to+\infty$`, points: 5 },
      ],
      answer: String.raw`由 $x=a(t-\sin t)$，$y=a(1-\cos t)$ 得
$$x'=a(1-\cos t)=2a\sin^2\frac t2,\qquad y'=a\sin t=2a\sin\frac t2\cos\frac t2,$$
故在 $0<t<2\pi$ 上 $\sin\frac t2>0$，速率
$$\sqrt{x'^2+y'^2}=2a\sin\frac t2.$$
又 $x''=a\sin t$，$y''=a\cos t$，所以
$$x'y''-y'x''=a^2\bigl[(1-\cos t)\cos t-\sin^2t\bigr]=a^2(\cos t-1)=-2a^2\sin^2\frac t2.$$
代入曲率公式
$$\kappa=\frac{|x'y''-y'x''|}{(x'^2+y'^2)^{3/2}}=\frac{2a^2\sin^2\frac t2}{\left(2a\sin\frac t2\right)^3}=\frac{1}{4a\sin\frac t2}.$$
曲率半径
$$\rho=\frac1\kappa=4a\sin\frac t2.$$
当 $t=\pi$ 时 $\sin\frac t2=1$，$\rho$ 取最大值 $4a$，$\kappa$ 取最小值 $\frac{1}{4a}$，即拱顶 $(a\pi,\ 2a)$ 处曲率最小；当 $t\to0^+$ 或 $t\to2\pi^-$ 时 $\rho\to0$，$\kappa\to+\infty$（尖点处曲率无界）。`,
      explanation: String.raw`摆线一拱的弧长为 $\int_0^{2\pi}2a\sin\frac t2\,\mathrm{d}t=8a$；其渐屈线是与它全等的摆线。`,
    },
    {
      id: "dg-e06",
      subject: "微分几何",
      chapter: "第二章 曲面论",
      source: "梅向明、黄敬之《微分几何》第五版 第二章 §2 第一基本形式、§3 第二基本形式与主曲率（正螺面例）",
      type: "essay",
      difficulty: 2,
      question: String.raw`求正螺面 $r(u,v)=(u\cos v,\ u\sin v,\ bv)$（$b>0$）的第一基本形式、第二基本形式、高斯曲率 $K$ 与平均曲率 $H$，并判断它是否为极小曲面。`,
      hints: [
        String.raw`求 $r_u,r_v,r_{uu},r_{uv},r_{vv}$，算 $E=r_u\cdot r_u$，$F=r_u\cdot r_v$，$G=r_v\cdot r_v$，单位法向量 $n=\frac{r_u\times r_v}{|r_u\times r_v|}$，再算 $L=n\cdot r_{uu}$，$M=n\cdot r_{uv}$，$N=n\cdot r_{vv}$。`,
        String.raw`$K=\frac{LN-M^2}{EG-F^2}$，$H=\frac{LG-2MF+NE}{2(EG-F^2)}$；本题 $L=N=0$，只需算 $M$。`,
      ],
      steps: [
        { text: String.raw`$r_u=(\cos v,\sin v,0)$，$r_v=(-u\sin v,u\cos v,b)$，得 $E=1,\ F=0,\ G=u^2+b^2$`, points: 4 },
        { text: String.raw`$r_u\times r_v=(b\sin v,-b\cos v,u)$，$n=\dfrac{(b\sin v,-b\cos v,u)}{\sqrt{u^2+b^2}}$`, points: 4 },
        { text: String.raw`$r_{uu}=0$，$r_{uv}=(-\sin v,\cos v,0)$，$r_{vv}=(-u\cos v,-u\sin v,0)$，得 $L=N=0$，$M=-\dfrac{b}{\sqrt{u^2+b^2}}$`, points: 5 },
        { text: String.raw`$K=\dfrac{LN-M^2}{EG-F^2}=-\dfrac{b^2}{(u^2+b^2)^2}$`, points: 4 },
        { text: String.raw`$H=\dfrac{LG-2MF+NE}{2(EG-F^2)}=0$，故正螺面是极小曲面`, points: 3 },
      ],
      answer: String.raw`求导：
$$r_u=(\cos v,\ \sin v,\ 0),\qquad r_v=(-u\sin v,\ u\cos v,\ b),$$
$$r_{uu}=(0,0,0),\qquad r_{uv}=(-\sin v,\ \cos v,\ 0),\qquad r_{vv}=(-u\cos v,\ -u\sin v,\ 0).$$
第一基本形式系数：
$$E=r_u\cdot r_u=1,\qquad F=r_u\cdot r_v=-u\sin v\cos v+u\sin v\cos v=0,\qquad G=r_v\cdot r_v=u^2+b^2.$$
故第一基本形式为 $\mathrm{I}=\mathrm{d}u^2+(u^2+b^2)\mathrm{d}v^2$，且 $EG-F^2=u^2+b^2$。

又
$$r_u\times r_v=\begin{vmatrix}\mathrm{i}&\mathrm{j}&\mathrm{k}\\\cos v&\sin v&0\\-u\sin v&u\cos v&b\end{vmatrix}=(b\sin v,\ -b\cos v,\ u),$$
$|r_u\times r_v|=\sqrt{u^2+b^2}$，单位法向量
$$n=\frac{(b\sin v,\ -b\cos v,\ u)}{\sqrt{u^2+b^2}}.$$
第二基本形式系数：
$$L=n\cdot r_{uu}=0,\qquad N=n\cdot r_{vv}=\frac{-ub\sin v\cos v+ub\sin v\cos v}{\sqrt{u^2+b^2}}=0,$$
$$M=n\cdot r_{uv}=\frac{-b\sin^2v-b\cos^2v}{\sqrt{u^2+b^2}}=-\frac{b}{\sqrt{u^2+b^2}}.$$
故 $\mathrm{II}=-\frac{2b}{\sqrt{u^2+b^2}}\,\mathrm{d}u\,\mathrm{d}v$。于是
$$K=\frac{LN-M^2}{EG-F^2}=\frac{-\frac{b^2}{u^2+b^2}}{u^2+b^2}=-\frac{b^2}{(u^2+b^2)^2},$$
$$H=\frac{LG-2MF+NE}{2(EG-F^2)}=0.$$
因为平均曲率 $H\equiv0$，正螺面是极小曲面。`,
      explanation: String.raw`正螺面与悬链面是仅有的两个直纹极小曲面，且局部等距；$K<0$ 说明正螺面上每一点都是双曲点。`,
    },
    {
      id: "dg-e07",
      subject: "微分几何",
      chapter: "第二章 曲面论",
      source: "梅向明、黄敬之《微分几何》第五版 第二章 §2 第一基本形式、§3 第二基本形式与主曲率（球面例）",
      type: "essay",
      difficulty: 1,
      question: String.raw`设球面 $r(\theta,\varphi)=(R\sin\theta\cos\varphi,\ R\sin\theta\sin\varphi,\ R\cos\theta)$（$R>0$，$0<\theta<\pi$）。求它的第一、第二基本形式、高斯曲率与平均曲率（取外法向）。`,
      hints: [
        String.raw`$r_\theta\times r_\varphi=R^2\sin\theta\,(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)$，外法向 $n=(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)$。`,
        String.raw`分别求 $r_\theta,r_\varphi,r_{\theta\theta},r_{\theta\varphi},r_{\varphi\varphi}$ 与 $n$ 的内积得 $L,M,N$；球面的主曲率都是 $\pm\frac1R$。`,
      ],
      steps: [
        { text: String.raw`求导得 $E=R^2,\ F=0,\ G=R^2\sin^2\theta$，$\mathrm{I}=R^2(\mathrm{d}\theta^2+\sin^2\theta\,\mathrm{d}\varphi^2)$`, points: 4 },
        { text: String.raw`外法向 $n=(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)$；$L=n\cdot r_{\theta\theta}=-R$，$M=0$，$N=n\cdot r_{\varphi\varphi}=-R\sin^2\theta$`, points: 7 },
        { text: String.raw`$K=\dfrac{LN-M^2}{EG-F^2}=\dfrac{R^2\sin^2\theta}{R^4\sin^2\theta}=\dfrac{1}{R^2}$`, points: 5 },
        { text: String.raw`$H=\dfrac{LG+NE}{2(EG-F^2)}=-\dfrac1R$；主曲率 $k_1=k_2=-\dfrac1R$（脐点）`, points: 4 },
      ],
      answer: String.raw`求导：
$$r_\theta=R(\cos\theta\cos\varphi,\ \cos\theta\sin\varphi,\ -\sin\theta),\qquad r_\varphi=R\sin\theta(-\sin\varphi,\ \cos\varphi,\ 0),$$
$$r_{\theta\theta}=-R(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta),\qquad r_{\theta\varphi}=R\cos\theta(-\sin\varphi,\ \cos\varphi,\ 0),$$
$$r_{\varphi\varphi}=-R\sin\theta(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ 0).$$
于是 $E=R^2$，$F=0$，$G=R^2\sin^2\theta$，第一基本形式
$$\mathrm{I}=R^2\left(\mathrm{d}\theta^2+\sin^2\theta\,\mathrm{d}\varphi^2\right).$$
又
$$r_\theta\times r_\varphi=R^2\sin\theta\,(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta),$$
故外法向 $n=(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta)$。于是
$$L=n\cdot r_{\theta\theta}=-R,\qquad M=n\cdot r_{\theta\varphi}=0,\qquad N=n\cdot r_{\varphi\varphi}=-R\sin^2\theta,$$
第二基本形式 $\mathrm{II}=-R(\mathrm{d}\theta^2+\sin^2\theta\,\mathrm{d}\varphi^2)$。所以
$$K=\frac{LN-M^2}{EG-F^2}=\frac{R^2\sin^2\theta}{R^2\cdot R^2\sin^2\theta}=\frac{1}{R^2},$$
$$H=\frac{LG-2MF+NE}{2(EG-F^2)}=\frac{-R\cdot R^2\sin^2\theta-R\sin^2\theta\cdot R^2}{2R^4\sin^2\theta}=-\frac1R.$$
两个主曲率 $k_1=k_2=-\frac1R$，球面上每一点都是脐点；半径为 $R$ 的球面高斯曲率为 $\frac{1}{R^2}$，平均曲率为 $-\frac1R$（取外法向时）。`,
      explanation: String.raw`平均曲率的符号依赖于法向的选取：取内法向则 $H=+\frac1R$、$\mathrm{II}=R(\mathrm{d}\theta^2+\sin^2\theta\,\mathrm{d}\varphi^2)$，而 $K$ 不变。球面的 $K>0$，每点都是椭圆点（脐点）。`,
    },
    {
      id: "dg-e08",
      subject: "微分几何",
      chapter: "第二章 曲面论",
      source: "梅向明、黄敬之《微分几何》第五版 第二章 §3.4 曲面的渐近方向和共轭方向",
      type: "essay",
      difficulty: 2,
      question: String.raw`设曲面 $z=xy$，即 $r(x,y)=(x,\ y,\ xy)$。求它的第一、第二基本形式与高斯曲率，判断曲面上点的类型，并求其渐近线。`,
      hints: [
        String.raw`$r_x=(1,0,y)$，$r_y=(0,1,x)$，$r_{xx}=r_{yy}=0$，$r_{xy}=(0,0,1)$。`,
        String.raw`$r_x\times r_y=(-y,-x,1)$；$K=\frac{LN-M^2}{EG-F^2}$。渐近方向是使第二基本形式等于零的方向：$L\,\mathrm{d}x^2+2M\,\mathrm{d}x\,\mathrm{d}y+N\,\mathrm{d}y^2=0$。`,
      ],
      steps: [
        { text: String.raw`$E=1+y^2,\ F=xy,\ G=1+x^2$，$EG-F^2=1+x^2+y^2$`, points: 5 },
        { text: String.raw`$n=\dfrac{(-y,-x,1)}{\sqrt{1+x^2+y^2}}$，$L=N=0$，$M=\dfrac{1}{\sqrt{1+x^2+y^2}}$`, points: 5 },
        { text: String.raw`$K=\dfrac{-M^2}{EG-F^2}=-\dfrac{1}{(1+x^2+y^2)^2}<0$，故曲面上每点都是双曲点`, points: 5 },
        { text: String.raw`渐近方向满足 $\mathrm{II}=2M\,\mathrm{d}x\,\mathrm{d}y=0$，即 $\mathrm{d}x=0$ 或 $\mathrm{d}y=0$；对应两族直线 $x=c$、$y=c$（两族直母线）`, points: 5 },
      ],
      answer: String.raw`令 $r(x,y)=(x,\ y,\ xy)$，则
$$r_x=(1,\ 0,\ y),\qquad r_y=(0,\ 1,\ x),\qquad r_{xx}=r_{yy}=(0,0,0),\qquad r_{xy}=(0,\ 0,\ 1).$$
第一基本形式系数：
$$E=r_x\cdot r_x=1+y^2,\qquad F=r_x\cdot r_y=xy,\qquad G=r_y\cdot r_y=1+x^2,$$
$$EG-F^2=(1+y^2)(1+x^2)-x^2y^2=1+x^2+y^2.$$
又
$$r_x\times r_y=\begin{vmatrix}\mathrm{i}&\mathrm{j}&\mathrm{k}\\1&0&y\\0&1&x\end{vmatrix}=(-y,\ -x,\ 1),$$
故单位法向量 $n=\frac{(-y,-x,1)}{\sqrt{1+x^2+y^2}}$。于是
$$L=n\cdot r_{xx}=0,\qquad N=n\cdot r_{yy}=0,\qquad M=n\cdot r_{xy}=\frac{1}{\sqrt{1+x^2+y^2}},$$
第二基本形式 $\mathrm{II}=\frac{2}{\sqrt{1+x^2+y^2}}\,\mathrm{d}x\,\mathrm{d}y$。高斯曲率
$$K=\frac{LN-M^2}{EG-F^2}=\frac{-\frac{1}{1+x^2+y^2}}{1+x^2+y^2}=-\frac{1}{(1+x^2+y^2)^2}<0.$$
因此曲面上每一点处 $LN-M^2<0$，都是双曲点（鞍点）。

渐近方向由 $\mathrm{II}=0$ 给出：
$$\frac{2}{\sqrt{1+x^2+y^2}}\,\mathrm{d}x\,\mathrm{d}y=0\quad\Longleftrightarrow\quad \mathrm{d}x=0\ \text{或}\ \mathrm{d}y=0.$$
所以曲面上的渐近线是两族坐标直线：$x=c$（$y$ 变化）与 $y=c$（$x$ 变化），在曲面上即两族直母线，它们正好是双曲抛物面的两族直母线。`,
      explanation: String.raw`曲面 $z=xy$ 通过正交变换可化为双曲抛物面（马鞍面）$z=\frac{X^2-Y^2}{2}$；$K<0$ 的点为双曲点，$K=0$ 为抛物点（或平点），$K>0$ 为椭圆点。`,
    },

    {
      id: "dg-e09",
      subject: "微分几何",
      chapter: "第二章 曲面论",
      source: "梅向明、黄敬之《微分几何》第五版 第二章 §6.7 极小曲面",
      type: "essay",
      difficulty: 2,
      question: String.raw`求悬链面 $r(u,v)=(a\cosh\frac ua\cos v,\ a\cosh\frac ua\sin v,\ u)$（$a>0$）的第一、第二基本形式、高斯曲率 $K$ 与平均曲率 $H$。`,
      hints: [
        String.raw`记 $f(u)=a\cosh\frac ua$，则 $f'=\sinh\frac ua$，$f''=\frac1a\cosh\frac ua$，且 $W:=\sqrt{1+f'^2}=\cosh\frac ua=\frac fa$。`,
        String.raw`$r_u=(f'\cos v,f'\sin v,1)$，$r_v=(-f\sin v,f\cos v,0)$，$r_u\times r_v=f(-\cos v,-\sin v,f')$，故 $n=\frac{(-\cos v,-\sin v,f')}{W}$；再算 $L=n\cdot r_{uu}$、$M=n\cdot r_{uv}$、$N=n\cdot r_{vv}$。`,
      ],
      steps: [
        { text: String.raw`$f'=\sinh\frac ua$，$f''=\frac1a\cosh\frac ua$，$W=\cosh\frac ua=\frac fa$；$E=1+f'^2=W^2,\ F=0,\ G=f^2$`, points: 5 },
        { text: String.raw`$n=\dfrac{(-\cos v,-\sin v,f')}{W}$，$L=n\cdot r_{uu}=-\dfrac{f''}{W}=-\dfrac1a$，$M=0$，$N=n\cdot r_{vv}=\dfrac fW=a$`, points: 7 },
        { text: String.raw`$K=\dfrac{LN-M^2}{EG-F^2}=\dfrac{-1}{W^2f^2}=-\dfrac{1}{a^2\cosh^4(u/a)}$`, points: 4 },
        { text: String.raw`$H=\dfrac{LG-2MF+NE}{2(EG-F^2)}=\dfrac{-\frac1a\cdot a^2\cosh^2\frac ua+a\cdot\cosh^2\frac ua}{2a^2\cosh^4\frac ua}=0$`, points: 4 },
      ],
      answer: String.raw`记 $f(u)=a\cosh\frac ua$，则
$$f'=\sinh\frac ua,\qquad f''=\frac1a\cosh\frac ua,\qquad W:=\sqrt{1+f'^2}=\cosh\frac ua=\frac fa>0.$$
于是
$$r_u=(f'\cos v,\ f'\sin v,\ 1),\qquad r_v=(-f\sin v,\ f\cos v,\ 0),$$
$$r_{uu}=(f''\cos v,\ f''\sin v,\ 0),\qquad r_{uv}=(-f'\sin v,\ f'\cos v,\ 0),\qquad r_{vv}=(-f\cos v,\ -f\sin v,\ 0).$$
第一基本形式系数：
$$E=r_u\cdot r_u=f'^2+1=W^2=\cosh^2\frac ua,\qquad F=r_u\cdot r_v=-f'f\cos v\sin v+f'f\sin v\cos v=0,$$
$$G=r_v\cdot r_v=f^2=a^2\cosh^2\frac ua.$$
又
$$r_u\times r_v=\begin{vmatrix}\mathrm{i}&\mathrm{j}&\mathrm{k}\\f'\cos v&f'\sin v&1\\-f\sin v&f\cos v&0\end{vmatrix}=f(-\cos v,\ -\sin v,\ f'),$$
$|r_u\times r_v|=f\sqrt{1+f'^2}=fW$，故单位法向量
$$n=\frac{(-\cos v,\ -\sin v,\ f')}{W}.$$
第二基本形式系数：
$$L=n\cdot r_{uu}=\frac{-f''\cos^2v-f''\sin^2v}{W}=-\frac{f''}{W}=-\frac1a,$$
$$M=n\cdot r_{uv}=\frac{f'\sin v\cos v-f'\cos v\sin v}{W}=0,$$
$$N=n\cdot r_{vv}=\frac{f\cos^2v+f\sin^2v}{W}=\frac fW=a.$$
因此
$$K=\frac{LN-M^2}{EG-F^2}=\frac{-\frac1a\cdot a}{W^2f^2}=-\frac{1}{a^2\cosh^4\frac ua},$$
$$H=\frac{LG-2MF+NE}{2(EG-F^2)}=\frac{-\frac1a\cdot a^2\cosh^2\frac ua+0+a\cdot\cosh^2\frac ua}{2a^2\cosh^4\frac ua}=0.$$
故悬链面是极小曲面。`,
      explanation: String.raw`悬链面与正螺面局部等距，且都是极小曲面；$K<0$ 说明悬链面上每一点都是双曲点。`,
    },
    {
      id: "dg-e10",
      subject: "微分几何",
      chapter: "第二章 曲面论",
      source: "梅向明、黄敬之《微分几何》第五版 第二章 §6.2 曲面上的测地线",
      type: "essay",
      difficulty: 2,
      question: String.raw`设圆柱面 $r(u,v)=(a\cos u,\ a\sin u,\ v)$（$a>0$，$0\le u<2\pi$）。求它的第一基本形式，写出测地线方程并求全部测地线。`,
      hints: [
        String.raw`$r_u=(-a\sin u,a\cos u,0)$，$r_v=(0,0,1)$，故 $E=a^2$，$F=0$，$G=1$，且系数都是常数。`,
        String.raw`测地线方程是 $\frac{\mathrm{d}^2u^k}{\mathrm{d}s^2}+\sum_{i,j}\Gamma^k_{ij}\frac{\mathrm{d}u^i}{\mathrm{d}s}\frac{\mathrm{d}u^j}{\mathrm{d}s}=0$；度量系数为常数时 Christoffel 符号全为零。`,
      ],
      steps: [
        { text: String.raw`求导得 $E=a^2,\ F=0,\ G=1$，第一基本形式 $\mathrm{I}=a^2\mathrm{d}u^2+\mathrm{d}v^2$`, points: 4 },
        { text: String.raw`由 $g_{ij}$ 为常数及 $g^{ij}$ 为常数，算得全部 Christoffel 符号 $\Gamma^k_{ij}=0$`, points: 5 },
        { text: String.raw`测地线方程化为 $\ddot u=0,\ \ddot v=0$（对弧长 $s$），解为 $u=c_1s+c_2,\ v=c_3s+c_4$，且 $a^2c_1^2+c_3^2=1$`, points: 5 },
        { text: String.raw`分类：$c_1=0$ 时为纬圆 $u=$ 常数；$c_1\neq0$ 时为 $v=ku+v_0$（$k\in\mathbb{R}$），$k=0$ 是直母线，$k\neq0$ 是圆柱螺旋线`, points: 6 },
      ],
      answer: String.raw`$r_u=(-a\sin u,\ a\cos u,\ 0)$，$r_v=(0,\ 0,\ 1)$，所以
$$E=r_u\cdot r_u=a^2,\qquad F=r_u\cdot r_v=0,\qquad G=r_v\cdot r_v=1.$$
第一基本形式为 $\mathrm{I}=a^2\,\mathrm{d}u^2+\mathrm{d}v^2$，即 $\mathrm{d}s^2=a^2\,\mathrm{d}u^2+\mathrm{d}v^2$。由于 $g_{ij}$ 均为常数，$g^{ij}$ 也为常数，Christoffel 符号
$$\Gamma^k_{ij}=\frac12g^{kl}\left(\frac{\partial g_{jl}}{\partial u^i}+\frac{\partial g_{il}}{\partial u^j}-\frac{\partial g_{ij}}{\partial u^l}\right)=0.$$
于是测地线方程化为
$$\frac{\mathrm{d}^2u}{\mathrm{d}s^2}=0,\qquad \frac{\mathrm{d}^2v}{\mathrm{d}s^2}=0,$$
其通解为
$$u=c_1s+c_2,\qquad v=c_3s+c_4,$$
其中 $c_1,c_3$ 为常数，且由 $s$ 是弧长参数得 $a^2c_1^2+c_3^2=1$。

- 若 $c_1=0$，则 $c_3=\pm1$，$u=c_2$ 为常数、$v=\pm s+c_4$：这是平面 $z=\text{常数}$ 截圆柱面所得的纬圆。
- 若 $c_1\neq0$，则 $c_1=\pm\sqrt{1-c_3^2}/a\neq0$，消去 $s$ 得
$$v=\frac{c_3}{c_1}(u-c_2)+c_4=ku+v_0,\qquad k=\frac{c_3}{c_1}\in\mathbb{R}.$$
当 $k=0$（即 $c_3=0$）时 $v=v_0$ 为常数，这是直母线；当 $k\neq0$ 时是圆柱螺旋线。

所以圆柱面上的测地线恰为：纬圆（$u=$ 常数）与 $v=ku+v_0$（$k\in\mathbb{R}$，其中 $k=0$ 为直母线，$k\neq0$ 为螺旋线）。`,
      explanation: String.raw`圆柱面与平面局部等距（沿直母线剪开即可展开成平面），平面上的测地线是直线，卷回圆柱面后即为上述三类曲线。`,
    },
    {
      id: "dg-e11",
      subject: "微分几何",
      chapter: "第二章 曲面论",
      source: "梅向明、黄敬之《微分几何》第五版 第二章 §6.2 曲面上的测地线（旋转曲面）",
      type: "essay",
      difficulty: 3,
      question: String.raw`设旋转曲面 $r(u,v)=(f(u)\cos v,\ f(u)\sin v,\ g(u))$，其中 $f(u)>0$ 且 $f'(u)^2+g'(u)^2>0$。证明：(1) 经线 $v=v_0$ 是测地线；(2) 纬圆 $u=u_0$ 是测地线当且仅当 $f'(u_0)=0$。`,
      hints: [
        String.raw`记 $e_r=(\cos v,\sin v,0)$，$e_\theta=(-\sin v,\cos v,0)$，$W=\sqrt{f'^2+g'^2}$；则 $r_u=f'e_r+g'e_z$，$r_v=fe_\theta$，$n=\frac{-g'e_r+f'e_z}{W}$。`,
        String.raw`曲线是测地线 $\Leftrightarrow$ 测地曲率为零 $\Leftrightarrow$ 加速度 $\frac{\mathrm{d}T}{\mathrm{d}s}$ 与 $n$ 平行。对经线、纬圆分别求 $T$ 与 $\frac{\mathrm{d}T}{\mathrm{d}s}$。`,
      ],
      steps: [
        { text: String.raw`求 $E=W^2,\ F=0,\ G=f^2$，$n=\dfrac{-g'e_r+f'e_z}{W}$`, points: 4 },
        { text: String.raw`经线：$T=\dfrac{f'e_r+g'e_z}{W}$，算得 $\dfrac{\mathrm{d}T}{\mathrm{d}s}=-\dfrac{f''g'-f'g''}{W^3}\,n\parallel n$，测地曲率为零`, points: 7 },
        { text: String.raw`纬圆：$T=e_\theta$，$\dfrac{\mathrm{d}T}{\mathrm{d}s}=-\dfrac{e_r}{f}=\dfrac{g'}{fW}\,n+\dfrac{f'}{fW}\,(n\times T)$`, points: 6 },
        { text: String.raw`纬圆测地 $\Leftrightarrow$ 测地曲率 $k_g=\dfrac{f'}{fW}=0\Leftrightarrow f'(u_0)=0$`, points: 3 },
      ],
      answer: String.raw`记 $e_r=(\cos v,\sin v,0)$，$e_\theta=(-\sin v,\cos v,0)$，$e_z=(0,0,1)$，$W=\sqrt{f'^2+g'^2}$。则
$$r_u=f'e_r+g'e_z,\qquad r_v=fe_\theta,$$
$$E=W^2,\qquad F=0,\qquad G=f^2.$$
又 $e_r\times e_\theta=e_z$，$e_z\times e_\theta=-e_r$，故
$$r_u\times r_v=f\bigl(f'(e_r\times e_\theta)+g'(e_z\times e_\theta)\bigr)=f(f'e_z-g'e_r),$$
单位法向量
$$n=\frac{-g'e_r+f'e_z}{W}.$$

(1) 经线 $v=v_0$：$e_r,e_z$ 为常向量，以 $u$ 为参数，$\mathrm{d}s=W\,\mathrm{d}u$，单位切向量
$$T=\frac{f'e_r+g'e_z}{W}.$$
计算
$$\frac{\mathrm{d}T}{\mathrm{d}u}=\frac{(f''e_r+g''e_z)W^2-(f'e_r+g'e_z)(f'f''+g'g'')}{W^3}.$$
其 $e_r$ 分量为
$$f''W^2-f'(f'f''+g'g'')=f''g'^2-f'g'g''=g'(f''g'-f'g''),$$
$e_z$ 分量为
$$g''W^2-g'(f'f''+g'g'')=g''f'^2-f'g'f''=-f'(f''g'-f'g'').$$
所以
$$\frac{\mathrm{d}T}{\mathrm{d}u}=\frac{f''g'-f'g''}{W^3}\bigl(g'e_r-f'e_z\bigr)=-\frac{f''g'-f'g''}{W^3}\bigl(-g'e_r+f'e_z\bigr),$$
$$\frac{\mathrm{d}T}{\mathrm{d}s}=\frac1W\frac{\mathrm{d}T}{\mathrm{d}u}=-\frac{f''g'-f'g''}{W^3}\,n\parallel n.$$
故经线的测地曲率为零，是测地线。

(2) 纬圆 $u=u_0$：此时 $f,g,f',g'$ 均为常数，$r=f e_r+g e_z$（$e_r$ 随 $v$ 变化），弧长 $\mathrm{d}s=f\,\mathrm{d}v$，
$$T=\frac{r_v}{f}=e_\theta,\qquad \frac{\mathrm{d}T}{\mathrm{d}s}=\frac1f\frac{\mathrm{d}e_\theta}{\mathrm{d}v}=-\frac{e_r}{f}.$$
在正交单位基 $\{n,\ n\times T\}$ 中分解 $-e_r$：注意 $T=e_\theta$，
$$n\times T=\frac{-g'e_r+f'e_z}{W}\times e_\theta=\frac{-g'e_z-f'e_r}{W},$$
于是
$$-e_r=\frac{g'}{W}\,n+\frac{f'}{W}\,(n\times T).$$
（验证：右边 $=\frac{g'(-g'e_r+f'e_z)+f'(-f'e_r-g'e_z)}{W^2}=\frac{-(f'^2+g'^2)e_r}{W^2}=-e_r$。）因此
$$\frac{\mathrm{d}T}{\mathrm{d}s}=-\frac{e_r}{f}=\frac{g'}{fW}\,n+\frac{f'}{fW}\,(n\times T).$$
第一项为法曲率部分，第二项系数即为测地曲率：
$$k_g=\frac{f'}{fW}.$$
由于 $f>0,\ W>0$，纬圆是测地线 $\iff k_g=0\iff f'(u_0)=0$。`,
      explanation: String.raw`$f'(u_0)=0$ 表示该纬圆是旋转曲面的“腰圆”（半径 $f$ 取驻值），例如球面的赤道、旋转单叶双曲面的喉圆；经线则总是测地线（它位于曲面的对称平面内）。`,
    },
    {
      id: "dg-e12",
      subject: "微分几何",
      chapter: "第二章 曲面论",
      source: "梅向明、黄敬之《微分几何》第五版 第二章 §4.2 可展曲面",
      type: "essay",
      difficulty: 3,
      question: String.raw`设直纹面 $r(u,v)=a(u)+v\,l(u)$，其中 $l(u)$ 是单位向量函数，且 $r_u\times r_v\neq0$。证明：该直纹面是可展曲面（即高斯曲率 $K\equiv0$）当且仅当 $(a',l,l')=0$。`,
      hints: [
        String.raw`$r_u=a'+vl'$，$r_v=l$；于是 $r_{uv}=l'$，$r_{vv}=0$，故第二基本形式中 $N=0$，$M=n\cdot l'$。`,
        String.raw`$r_u\times r_v=(a'+vl')\times l$，与 $l'$ 作内积时 $v$ 项为零（$l\cdot l'=0$），得 $(r_u\times r_v)\cdot l'=(a'\times l)\cdot l'=(a',l,l')$；再由 $K=\frac{LN-M^2}{EG-F^2}$。`,
      ],
      steps: [
        { text: String.raw`$r_u=a'+vl'$，$r_v=l$，$r_{uv}=l'$，$r_{vv}=0$，故 $N=0$，$M=n\cdot l'=\dfrac{(r_u\times r_v)\cdot l'}{|r_u\times r_v|}$`, points: 6 },
        { text: String.raw`计算 $(r_u\times r_v)\cdot l'=(a'\times l)\cdot l'+(v(l'\times l))\cdot l'=(a',l,l')$`, points: 6 },
        { text: String.raw`$K=\dfrac{LN-M^2}{EG-F^2}=-\dfrac{M^2}{|r_u\times r_v|^2}=-\dfrac{(a',l,l')^2}{|r_u\times r_v|^4}$`, points: 4 },
        { text: String.raw`由 $r_u\times r_v\neq0$，$K\equiv0\iff(a',l,l')\equiv0$，即可展判别式`, points: 4 },
      ],
      answer: String.raw`记 $r(u,v)=a(u)+v\,l(u)$，$|l(u)|=1$。则
$$r_u=a'+vl',\qquad r_v=l,\qquad r_{uv}=l',\qquad r_{vv}=0.$$
设 $n=\frac{r_u\times r_v}{|r_u\times r_v|}$ 为单位法向量。由 $r_{vv}=0$ 得 $N=n\cdot r_{vv}=0$，而
$$M=n\cdot r_{uv}=\frac{(r_u\times r_v)\cdot l'}{|r_u\times r_v|}.$$
由于 $|l|=1$，有 $l\cdot l'=0$，故 $(l'\times l)\cdot l'=0$。于是
$$(r_u\times r_v)\cdot l'=\bigl[(a'+vl')\times l\bigr]\cdot l'=(a'\times l)\cdot l'=a'\cdot(l\times l')=(a',l,l').$$
所以
$$M=\frac{(a',l,l')}{|r_u\times r_v|}.$$
由高斯曲率公式 $K=\frac{LN-M^2}{EG-F^2}$，而 $EG-F^2=|r_u\times r_v|^2$、$N=0$，得
$$K=-\frac{M^2}{EG-F^2}=-\frac{(a',l,l')^2}{|r_u\times r_v|^4}.$$
因为曲面正则，$r_u\times r_v\neq0$，所以
$$K\equiv0\iff (a',l,l')\equiv0.$$
即直纹面可展当且仅当三向量 $a',l,l'$ 共面。`,
      explanation: String.raw`可展直纹面的三种情形：柱面（$l'\equiv0$）、锥面（$a'$ 与 $l$ 平行）、切线曲面（$a'$ 与 $l'$ 平行）；都满足 $(a',l,l')=0$。`,
    },

    {
      id: "dg-e13",
      subject: "微分几何",
      chapter: "第二章 曲面论",
      source: "梅向明、黄敬之《微分几何》第五版 第二章 §2.4 曲面域的面积",
      type: "essay",
      difficulty: 2,
      question: String.raw`求正螺面 $r(u,v)=(u\cos v,\ u\sin v,\ bv)$（$b>0$）在区域 $0\le u\le a,\ 0\le v\le2\pi$ 上的面积。`,
      hints: [
        String.raw`$E=1$，$F=0$，$G=u^2+b^2$，曲面积元 $\mathrm{d}S=\sqrt{EG-F^2}\,\mathrm{d}u\,\mathrm{d}v$。`,
        String.raw`用公式 $\int\sqrt{u^2+b^2}\,\mathrm{d}u=\frac u2\sqrt{u^2+b^2}+\frac{b^2}2\ln\left(u+\sqrt{u^2+b^2}\right)+C$。`,
      ],
      steps: [
        { text: String.raw`由 dg-e06 的计算，$E=1,\ F=0,\ G=u^2+b^2$`, points: 5 },
        { text: String.raw`$\mathrm{d}S=\sqrt{EG-F^2}\,\mathrm{d}u\,\mathrm{d}v=\sqrt{u^2+b^2}\,\mathrm{d}u\,\mathrm{d}v$`, points: 3 },
        { text: String.raw`$S=\int_0^{2\pi}\!\!\int_0^a\sqrt{u^2+b^2}\,\mathrm{d}u\,\mathrm{d}v$，用积分公式得 $\int_0^a\sqrt{u^2+b^2}\,\mathrm{d}u=\frac a2\sqrt{a^2+b^2}+\frac{b^2}2\ln\frac{a+\sqrt{a^2+b^2}}{b}$`, points: 8 },
        { text: String.raw`$S=\pi\left[a\sqrt{a^2+b^2}+b^2\ln\dfrac{a+\sqrt{a^2+b^2}}{b}\right]$`, points: 4 },
      ],
      answer: String.raw`由 $r_u=(\cos v,\sin v,0)$，$r_v=(-u\sin v,u\cos v,b)$ 得
$$E=1,\qquad F=0,\qquad G=u^2+b^2,$$
所以 $EG-F^2=u^2+b^2$，曲面积元 $\mathrm{d}S=\sqrt{u^2+b^2}\,\mathrm{d}u\,\mathrm{d}v$。于是
$$S=\int_0^{2\pi}\mathrm{d}v\int_0^a\sqrt{u^2+b^2}\,\mathrm{d}u=2\pi\int_0^a\sqrt{u^2+b^2}\,\mathrm{d}u.$$
利用积分公式
$$\int\sqrt{u^2+b^2}\,\mathrm{d}u=\frac u2\sqrt{u^2+b^2}+\frac{b^2}2\ln\left(u+\sqrt{u^2+b^2}\right)+C,$$
得
$$\int_0^a\sqrt{u^2+b^2}\,\mathrm{d}u=\frac a2\sqrt{a^2+b^2}+\frac{b^2}2\ln\frac{a+\sqrt{a^2+b^2}}{b}$$
（因为 $u=0$ 时 $\ln(b/b)=\ln1=0$）。所以
$$S=\pi\left[a\sqrt{a^2+b^2}+b^2\ln\frac{a+\sqrt{a^2+b^2}}{b}\right].$$`,
      explanation: String.raw`计算曲面积分前先算 $\sqrt{EG-F^2}$（即 $|r_u\times r_v|$）；积分 $\int_0^a\sqrt{u^2+b^2}\,\mathrm{d}u$ 也可令 $u=b\tan t$ 或 $u=b\sinh t$ 计算。`,
    },
    {
      id: "dg-e14",
      subject: "微分几何",
      chapter: "第一章 曲线论",
      source: "梅向明、黄敬之《微分几何》第五版 第一章 §3.3 空间曲线的曲率、挠率和伏雷内公式（平面曲线判别）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $r(s)$ 是弧长参数化的正则曲线，曲率 $\kappa(s)>0$。证明：$r(s)$ 是平面曲线（即它的像含在某平面内）当且仅当挠率 $\tau(s)\equiv0$。`,
      hints: [
        String.raw`必要性：若曲线在平面 $\Pi$ 内，取 $\Pi$ 的单位法向量 $\mathbf{e}$，则 $(r(s)-r_0)\cdot\mathbf{e}\equiv0$，逐次求导得 $T\cdot\mathbf{e}=0$、$N\cdot\mathbf{e}=0$，于是 $B=\pm\mathbf{e}$ 是常向量。`,
        String.raw`充分性：若 $\tau\equiv0$，由 $B'=-\tau N=0$ 得 $B$ 为常向量；再对 $r(s)\cdot B$ 求导得 $(r\cdot B)'=T\cdot B=0$。`,
      ],
      steps: [
        { text: String.raw`必要性：$(r-r_0)\cdot\mathbf{e}=0\Rightarrow T\cdot\mathbf{e}=0\Rightarrow\kappa N\cdot\mathbf{e}=0\Rightarrow N\cdot\mathbf{e}=0$`, points: 8 },
        { text: String.raw`于是 $B=T\times N=\pm\mathbf{e}$ 为常向量，$B'=0$ 即 $-\tau N=0$，由 $\kappa>0$ 得 $N\neq0$，故 $\tau\equiv0$`, points: 4 },
        { text: String.raw`充分性：$\tau\equiv0\Rightarrow B'=0$，$B$ 为常向量；$(r\cdot B)'=T\cdot B=0\Rightarrow r\cdot B=\text{常数}$，曲线在平面 $x\cdot B=\text{常数}$ 内`, points: 8 },
      ],
      answer: String.raw`(1) 必要性：设曲线位于平面 $\Pi$ 内，$\mathbf{e}$ 是 $\Pi$ 的单位法向量，$r_0$ 是 $\Pi$ 上一点，则对一切 $s$ 有
$$(r(s)-r_0)\cdot\mathbf{e}=0.$$
依次对弧长 $s$ 求导：$T\cdot\mathbf{e}=0$；再求导得 $\kappa N\cdot\mathbf{e}=0$，由 $\kappa>0$ 得 $N\cdot\mathbf{e}=0$。于是 $T,N$ 都垂直于 $\mathbf{e}$，而 $T,N,B$ 构成右手正交标架，故 $B=\pm\mathbf{e}$ 是常向量。由 Frenet 公式 $B'=-\tau N=0$，又 $N\neq0$，所以 $\tau\equiv0$。

(2) 充分性：设 $\tau\equiv0$。由 $B'=-\tau N=0$ 知 $B$ 是常向量。对函数 $r(s)\cdot B$ 求导：
$$(r(s)\cdot B)'=T\cdot B=0,$$
故 $r(s)\cdot B=$ 常数 $C$。于是曲线上的点都满足平面方程 $x\cdot B=C$，即 $r(s)$ 是平面曲线。`,
      explanation: String.raw`平面曲线的挠率为零，反之挠率恒为零的正则曲线必在某个平面内；$\kappa>0$ 保证主法向量 $N$ 有定义且不为零。`,
    },
    {
      id: "dg-e15",
      subject: "微分几何",
      chapter: "第一章 曲线论",
      source: "梅向明、黄敬之《微分几何》第五版 第一章 §3.3 空间曲线的曲率、挠率和伏雷内公式（一般参数公式）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $r(t)$ 是正则曲线（$r'(t)\neq0$），曲率 $\kappa(t)>0$，$s$ 为弧长，$v=\frac{\mathrm{d}s}{\mathrm{d}t}>0$。证明：
$$\kappa=\frac{|r'\times r''|}{|r'|^3},\qquad \tau=\frac{(r',r'',r''')}{|r'\times r''|^2}.$$`,
      hints: [
        String.raw`记 $T=\frac{\mathrm{d}r}{\mathrm{d}s}$，则 $r'=vT$；对 $t$ 求导时注意 $T'=\frac{\mathrm{d}T}{\mathrm{d}s}\cdot v=\kappa vN$，$N'=(-\kappa T+\tau B)v$。`,
        String.raw`依次求出 $r''$、$r'''$，再算 $r'\times r''$ 与 $(r',r'',r''')=(r'\times r'')\cdot r'''$。`,
      ],
      steps: [
        { text: String.raw`$r'=vT$；$r''=\dot vT+v^2\kappa N$；$r'''=(\ddot v-v^3\kappa^2)T+(3v\dot v\kappa+v^2\dot\kappa)N+v^3\kappa\tau B$`, points: 8 },
        { text: String.raw`$r'\times r''=vT\times(\dot vT+v^2\kappa N)=v^3\kappa B$，故 $|r'\times r''|=v^3\kappa$，$\kappa=\dfrac{|r'\times r''|}{v^3}=\dfrac{|r'\times r''|}{|r'|^3}$`, points: 5 },
        { text: String.raw`$(r',r'',r''')=(r'\times r'')\cdot r'''=v^3\kappa B\cdot(v^3\kappa\tau B)=v^6\kappa^2\tau$`, points: 4 },
        { text: String.raw`故 $\tau=\dfrac{(r',r'',r''')}{v^6\kappa^2}=\dfrac{(r',r'',r''')}{|r'\times r''|^2}$`, points: 3 },
      ],
      answer: String.raw`以 $s$ 表示弧长，$T,N,B$ 为 Frenet 标架，则 $\frac{\mathrm{d}T}{\mathrm{d}s}=\kappa N$，$\frac{\mathrm{d}N}{\mathrm{d}s}=-\kappa T+\tau B$，$\frac{\mathrm{d}B}{\mathrm{d}s}=-\tau N$。记 $v=\frac{\mathrm{d}s}{\mathrm{d}t}=|r'|>0$，则对 $t$ 求导时 $\dot T=\kappa vN$，$\dot N=v(-\kappa T+\tau B)$，$\dot B=-\tau vN$。

由 $r'=vT$ 得
$$r''=\dot vT+v\dot T=\dot vT+v^2\kappa N.$$
再求导：
$$r'''=\ddot vT+\dot v\dot T+2v\dot v\kappa N+v^2\dot\kappa N+v^2\kappa\dot N$$
$$=\ddot vT+\dot v\kappa vN+2v\dot v\kappa N+v^2\dot\kappa N+v^2\kappa\cdot v(-\kappa T+\tau B)$$
$$=(\ddot v-v^3\kappa^2)T+(3v\dot v\kappa+v^2\dot\kappa)N+v^3\kappa\tau B.$$
计算叉积：
$$r'\times r''=vT\times(\dot vT+v^2\kappa N)=v^3\kappa(T\times N)=v^3\kappa B,$$
所以 $|r'\times r''|=v^3\kappa$，即
$$\kappa=\frac{|r'\times r''|}{v^3}=\frac{|r'\times r''|}{|r'|^3}.$$
再算混合积：
$$(r',r'',r''')=(r'\times r'')\cdot r'''=v^3\kappa B\cdot\bigl[(\ddot v-v^3\kappa^2)T+(3v\dot v\kappa+v^2\dot\kappa)N+v^3\kappa\tau B\bigr]=v^6\kappa^2\tau.$$
因此
$$\tau=\frac{(r',r'',r''')}{v^6\kappa^2}=\frac{(r',r'',r''')}{|r'\times r''|^2}.$$`,
      explanation: String.raw`这两个公式是一般参数下计算曲率、挠率的基本工具；弧长参数时 $v\equiv1$，退化为 $\kappa=|r''|$、$\tau=\frac{(r',r'',r''')}{|r''|^2}$。`,
    },
    {
      id: "dg-e16",
      subject: "微分几何",
      chapter: "第二章 曲面论",
      source: "梅向明、黄敬之《微分几何》第五版 第二章 §3.6 曲面的主曲率、高斯曲率和平均曲率（旋转曲面）",
      type: "essay",
      difficulty: 3,
      question: String.raw`设旋转曲面 $r(u,v)=(f(u)\cos v,\ f(u)\sin v,\ g(u))$，其中 $f(u)>0$，$W=\sqrt{f'(u)^2+g'(u)^2}>0$。证明它的高斯曲率为
$$K=\frac{g'(f'g''-f''g')}{f\,W^4},$$
并由此证明：当 $u$ 是经线的弧长参数时，$K=-\dfrac{f''}{f}$。`,
      hints: [
        String.raw`记 $e_r=(\cos v,\sin v,0)$，$e_\theta=(-\sin v,\cos v,0)$，则 $r_u=f'e_r+g'e_z$，$r_v=fe_\theta$，$n=\frac{-g'e_r+f'e_z}{W}$，$E=W^2$，$F=0$，$G=f^2$。`,
        String.raw`$r_{uu}=f''e_r+g''e_z$，$r_{uv}=f'e_\theta$，$r_{vv}=-fe_r$，算出 $L,M,N$ 后代入 $K=\frac{LN-M^2}{EG-F^2}$；$u$ 为弧长参数时 $W\equiv1$，由 $f'^2+g'^2=1$ 求导得 $f'f''+g'g''=0$。`,
      ],
      steps: [
        { text: String.raw`$E=W^2,\ F=0,\ G=f^2$；$r_{uu}=f''e_r+g''e_z,\ r_{uv}=f'e_\theta,\ r_{vv}=-fe_r$`, points: 5 },
        { text: String.raw`单位法向量 $n=\dfrac{-g'e_r+f'e_z}{W}$`, points: 3 },
        { text: String.raw`$L=n\cdot r_{uu}=\dfrac{f'g''-f''g'}{W}$，$M=0$，$N=n\cdot r_{vv}=\dfrac{fg'}{W}$`, points: 7 },
        { text: String.raw`$K=\dfrac{LN-M^2}{EG-F^2}=\dfrac{g'(f'g''-f''g')}{fW^4}$；当 $W\equiv1$ 时由 $f'f''+g'g''=0$ 得分子 $=-f''(f'^2+g'^2)=-f''$，故 $K=-\dfrac{f''}{f}$`, points: 5 },
      ],
      answer: String.raw`记 $e_r=(\cos v,\sin v,0)$，$e_\theta=(-\sin v,\cos v,0)$，$e_z=(0,0,1)$，则
$$r_u=f'e_r+g'e_z,\qquad r_v=fe_\theta,$$
且 $r_u\times r_v=f(f'e_z-g'e_r)$，故单位法向量
$$n=\frac{-g'e_r+f'e_z}{W},\qquad W=\sqrt{f'^2+g'^2}.$$
第一基本形式系数为
$$E=r_u\cdot r_u=W^2,\qquad F=r_u\cdot r_v=0,\qquad G=r_v\cdot r_v=f^2,\qquad EG-F^2=f^2W^2.$$
二阶导数为
$$r_{uu}=f''e_r+g''e_z,\qquad r_{uv}=f'e_\theta,\qquad r_{vv}=-fe_r.$$
于是 $M=n\cdot r_{uv}=0$，且
$$L=n\cdot r_{uu}=\frac{-g'f''+f'g''}{W}=\frac{f'g''-f''g'}{W},\qquad N=n\cdot r_{vv}=\frac{(-g'e_r+f'e_z)\cdot(-fe_r)}{W}=\frac{fg'}{W}.$$
所以
$$K=\frac{LN-M^2}{EG-F^2}=\frac{\frac{f'g''-f''g'}{W}\cdot\frac{fg'}{W}}{f^2W^2}=\frac{g'(f'g''-f''g')}{f\,W^4}.$$
当 $u$ 是经线的弧长参数时，$f'^2+g'^2\equiv1$，即 $W\equiv1$。两边对 $u$ 求导得
$$f'f''+g'g''=0\quad\Longrightarrow\quad f'g'g''+g'^2f''=0.$$
于是
$$g'(f'g''-f''g')=f'g'g''-g'^2f''=-(f'^2+g'^2)f''=-f'',$$
代入上式得
$$K=-\frac{f''}{f}.$$`,
      explanation: String.raw`球面 $f=R\sin\frac sR$，$g=R\cos\frac sR$（$s$ 为经线弧长）给出 $f''=-\frac f{R^2}$，故 $K=\frac1{R^2}$，与 dg-e07 的计算一致。`,
    },

    /* ======================= 计算方法（黄云清等《数值计算方法》第二版） ======================= */
    {
      id: "num-e01",
      subject: "计算方法",
      chapter: "第1章 引论",
      source: "黄云清等《数值计算方法》第二版 第1章 §1.3 误差的基本概念（有效数字与误差限）",
      type: "essay",
      difficulty: 1,
      question: String.raw`设近似数 $x^*=\pm0.a_1a_2\cdots a_n\times10^m$（$a_1\neq0$）具有 $n$ 位有效数字，即 $|x-x^*|\le\frac12\times10^{m-n}$。证明其相对误差限满足
$$\left|\frac{x-x^*}{x^*}\right|\le\frac{1}{2a_1}\times10^{1-n}.$$
并判断 $x^*=3.142$ 作为 $\pi$ 的近似值有几位有效数字，求其绝对误差限与相对误差限。`,
      hints: [
        String.raw`由 $a_1\neq0$ 得 $|x^*|\ge a_1\times10^{m-1}$；把误差限除以 $|x^*|$ 的下界。`,
        String.raw`$3.142=0.3142\times10^1$，故 $m=1,\ a_1=3$；检验 $|\pi-3.142|$ 是否不超过 $\frac12\times10^{m-n}$。`,
      ],
      steps: [
        { text: String.raw`由有效数字定义 $|x-x^*|\le\frac12\times10^{m-n}$，且 $|x^*|\ge a_1\times10^{m-1}$`, points: 6 },
        { text: String.raw`相除得 $\left|\frac{x-x^*}{x^*}\right|\le\frac{\frac12\times10^{m-n}}{a_1\times10^{m-1}}=\frac{1}{2a_1}\times10^{1-n}$`, points: 7 },
        { text: String.raw`$3.142=0.3142\times10^1$，$m=1,\ a_1=3$；$|\pi-3.142|\approx0.000407\le0.0005=\frac12\times10^{1-4}$，故有 $4$ 位有效数字`, points: 4 },
        { text: String.raw`绝对误差限 $\frac12\times10^{-3}=0.0005$，相对误差限 $\frac{1}{2\times3}\times10^{-3}=\frac16\times10^{-3}\approx0.0167\%$`, points: 3 },
      ],
      answer: String.raw`因为 $a_1\neq0$，所以
$$|x^*|\ge a_1\times10^{m-1}.$$
由有效数字的定义 $|x-x^*|\le\frac12\times10^{m-n}$，得
$$\left|\frac{x-x^*}{x^*}\right|\le\frac{\frac12\times10^{m-n}}{a_1\times10^{m-1}}=\frac{1}{2a_1}\times10^{1-n}.$$
对于 $x^*=3.142=0.3142\times10^1$，有 $m=1$，$a_1=3$。因为
$$|\pi-3.142|\approx|3.14159265-3.142|=0.000407\le0.0005=\frac12\times10^{1-4},$$
所以 $x^*=3.142$ 具有 $4$ 位有效数字（$3,1,4,2$）。其绝对误差限为 $\frac12\times10^{-3}=0.0005$，相对误差限为
$$\frac{1}{2\times3}\times10^{1-4}=\frac16\times10^{-3}\approx0.0167\%.$$`,
      explanation: String.raw`有效数字位数 $n$ 与相对误差限的关系：$n$ 越大相对误差限越小；反之若相对误差限 $\le\frac{1}{2(a_1+1)}\times10^{1-n}$，则至少有 $n$ 位有效数字。`,
    },
    {
      id: "num-e02",
      subject: "计算方法",
      chapter: "第2章 函数基本逼近（一）——插值逼近",
      source: "黄云清等《数值计算方法》第二版 第2章 §2.2 Lagrange 插值",
      type: "essay",
      difficulty: 1,
      question: String.raw`已知函数表 $f(0)=1,\ f(1)=2,\ f(2)=5$。求过这三点的二次 Lagrange 插值多项式 $L_2(x)$，计算 $L_2(1.5)$，并写出插值余项。`,
      hints: [
        String.raw`$L_2(x)=\sum_{i=0}^2 y_i l_i(x)$，其中 $l_i(x)=\prod_{j\neq i}\frac{x-x_j}{x_i-x_j}$；先写出三个基函数 $l_0,l_1,l_2$。`,
        String.raw`余项 $R_2(x)=\frac{f^{(3)}(\xi)}{3!}x(x-1)(x-2)$（$\xi$ 介于 $0,1,2,x$ 之间）。`,
      ],
      steps: [
        { text: String.raw`写出基函数：$l_0=\frac{(x-1)(x-2)}{2}$，$l_1=-x(x-2)$，$l_2=\frac{x(x-1)}{2}$`, points: 6 },
        { text: String.raw`代入 $L_2(x)=l_0+2l_1+5l_2$ 化简得 $L_2(x)=x^2+1$`, points: 6 },
        { text: String.raw`$L_2(1.5)=1.5^2+1=3.25$`, points: 3 },
        { text: String.raw`余项 $R_2(x)=f(x)-L_2(x)=\frac{f^{(3)}(\xi)}{6}x(x-1)(x-2)$，$\xi$ 位于 $0,1,2,x$ 所决定的区间内`, points: 5 },
      ],
      answer: String.raw`节点 $x_0=0,\ x_1=1,\ x_2=2$，对应的 Lagrange 基函数为
$$l_0(x)=\frac{(x-1)(x-2)}{(0-1)(0-2)}=\frac{(x-1)(x-2)}{2},\qquad l_1(x)=\frac{x(x-2)}{(1-0)(1-2)}=-x(x-2),$$
$$l_2(x)=\frac{x(x-1)}{(2-0)(2-1)}=\frac{x(x-1)}{2}.$$
所以
$$L_2(x)=1\cdot l_0(x)+2\cdot l_1(x)+5\cdot l_2(x)=\frac{(x-1)(x-2)}{2}-2x(x-2)+\frac{5x(x-1)}{2}=x^2+1.$$
（验证：$L_2(0)=1,\ L_2(1)=2,\ L_2(2)=5$，与函数表一致。）于是
$$L_2(1.5)=1.5^2+1=3.25.$$
若 $f\in C^3[0,2]$，则插值余项为
$$R_2(x)=f(x)-L_2(x)=\frac{f^{(3)}(\xi)}{3!}x(x-1)(x-2),\qquad \xi\in(\min\{0,1,2,x\},\ \max\{0,1,2,x\}).$$`,
      explanation: String.raw`插值多项式在节点处必须与被插函数相等；对本题数据，$L_2(x)=x^2+1$ 恰是二次多项式。$L_2(1.5)=3.25$ 是 $f(1.5)$ 的近似值。`,
    },
    {
      id: "num-e03",
      subject: "计算方法",
      chapter: "第2章 函数基本逼近（一）——插值逼近",
      source: "黄云清等《数值计算方法》第二版 第2章 §2.2 Lagrange 插值（2.2.4 Newton 插值公式与差商表）",
      type: "essay",
      difficulty: 1,
      question: String.raw`已知 $f(x)=x^3$ 在节点 $x_0=0,\ x_1=1,\ x_2=2,\ x_3=3$ 处的函数值。构造差商表，写出 Newton 插值多项式 $N_3(x)$，并验证 $N_3(x)=x^3$。`,
      hints: [
        String.raw`一阶差商 $f[x_i,x_j]=\frac{f(x_j)-f(x_i)}{x_j-x_i}$，二阶差商 $f[x_i,x_j,x_k]=\frac{f[x_j,x_k]-f[x_i,x_j]}{x_k-x_i}$，其余类推。`,
        String.raw`Newton 插值公式 $N_3(x)=f(x_0)+f[x_0,x_1](x-x_0)+f[x_0,x_1,x_2](x-x_0)(x-x_1)+f[x_0,x_1,x_2,x_3](x-x_0)(x-x_1)(x-x_2)$。`,
      ],
      steps: [
        { text: String.raw`函数值：$f(0)=0,\ f(1)=1,\ f(2)=8,\ f(3)=27$`, points: 3 },
        { text: String.raw`一阶差商：$1,\ 7,\ 19$；二阶差商：$\frac{7-1}{2}=3$，$\frac{19-7}{2}=6$；三阶差商：$\frac{6-3}{3}=1$`, points: 8 },
        { text: String.raw`$N_3(x)=0+1\cdot x+3\cdot x(x-1)+1\cdot x(x-1)(x-2)$`, points: 5 },
        { text: String.raw`展开化简得 $N_3(x)=x^3$，与 $f(x)$ 一致`, points: 4 },
      ],
      answer: String.raw`函数值 $f(0)=0,\ f(1)=1,\ f(2)=8,\ f(3)=27$。列表计算差商：

$$\begin{array}{c|cccc}
x_i & f(x_i) & \text{一阶差商} & \text{二阶差商} & \text{三阶差商}\\ \hline
0 & 0 & & & \\
1 & 1 & 1 & & \\
2 & 8 & 7 & \frac{7-1}{2-0}=3 & \\
3 & 27 & 19 & \frac{19-7}{3-1}=6 & \frac{6-3}{3-0}=1
\end{array}$$

差商表对角线元素为 $f[0]=0$，$f[0,1]=1$，$f[0,1,2]=3$，$f[0,1,2,3]=1$。Newton 插值多项式为
$$N_3(x)=f(0)+f[0,1](x-0)+f[0,1,2](x-0)(x-1)+f[0,1,2,3](x-0)(x-1)(x-2)$$
$$=x+3x(x-1)+x(x-1)(x-2).$$
展开：
$$x+3x^2-3x+x^3-3x^2+2x=x^3.$$
即 $N_3(x)=x^3=f(x)$（因为 $f$ 本身是三次多项式，三次插值多项式与它恒等）。`,
      explanation: String.raw`差商具有对称性（与节点次序无关）；Newton 形式的优点是增加节点时只需在末尾添一项，便于逐次计算。`,
    },
    {
      id: "num-e04",
      subject: "计算方法",
      chapter: "第2章 函数基本逼近（一）——插值逼近",
      source: "黄云清等《数值计算方法》第二版 第2章 §2.4 误差分析（插值余项定理）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $f\in C^{n+1}[a,b]$，$a\le x_0<x_1<\cdots<x_n\le b$，$p_n(x)$ 是过这些节点的 $n$ 次插值多项式，$\omega_{n+1}(x)=\prod_{i=0}^n(x-x_i)$。证明：对任意 $x\in[a,b]$，存在 $\xi\in(a,b)$ 使
$$R_n(x)=f(x)-p_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\,\omega_{n+1}(x).$$`,
      hints: [
        String.raw`当 $x$ 等于某个节点时两边都是 $0$，结论显然。设 $x$ 不是节点，固定此 $x$，构造辅助函数 $\varphi(t)=f(t)-p_n(t)-K\omega_{n+1}(t)$，其中 $K=\frac{f(x)-p_n(x)}{\omega_{n+1}(x)}$。`,
        String.raw`$\varphi(t)$ 在 $t=x,x_0,\cdots,x_n$ 共 $n+2$ 个互异点处为零；反复用 Rolle 定理 $n+1$ 次，$\varphi^{(n+1)}(\xi)=0$，注意 $p_n^{(n+1)}\equiv0$，$\omega_{n+1}^{(n+1)}\equiv(n+1)!$。`,
      ],
      steps: [
        { text: String.raw`$x=x_i$ 时 $R_n(x_i)=0$，结论显然；设 $x\notin\{x_0,\cdots,x_n\}$，固定 $x$ 并令 $K=\dfrac{f(x)-p_n(x)}{\omega_{n+1}(x)}$`, points: 5 },
        { text: String.raw`构造 $\varphi(t)=f(t)-p_n(t)-K\omega_{n+1}(t)$，则 $\varphi(x)=0$ 且 $\varphi(x_i)=0\ (i=0,\cdots,n)$，共 $n+2$ 个互异零点`, points: 6 },
        { text: String.raw`由 Rolle 定理，$\varphi'$ 至少有 $n+1$ 个零点；反复应用，$\varphi^{(n+1)}$ 至少有 $1$ 个零点 $\xi\in(a,b)$`, points: 5 },
        { text: String.raw`由 $p_n^{(n+1)}\equiv0$ 及 $\omega_{n+1}^{(n+1)}\equiv(n+1)!$，得 $0=\varphi^{(n+1)}(\xi)=f^{(n+1)}(\xi)-K(n+1)!$，解出 $K$ 即得余项公式`, points: 4 },
      ],
      answer: String.raw`若 $x$ 是某个节点 $x_i$，则 $R_n(x_i)=0$ 且 $\omega_{n+1}(x_i)=0$，余项公式显然成立。以下设 $x\notin\{x_0,x_1,\cdots,x_n\}$，把 $x$ 视为 $[a,b]$ 中一个固定的点，令
$$K=\frac{f(x)-p_n(x)}{\omega_{n+1}(x)},$$
并构造辅助函数
$$\varphi(t)=f(t)-p_n(t)-K\,\omega_{n+1}(t),\qquad t\in[a,b].$$
由 $K$ 的定义，$\varphi(x)=f(x)-p_n(x)-K\omega_{n+1}(x)=0$；又对每个节点 $x_i$，$f(x_i)=p_n(x_i)$ 且 $\omega_{n+1}(x_i)=0$，故 $\varphi(x_i)=0\ (i=0,1,\cdots,n)$。于是 $\varphi(t)$ 在 $[a,b]$ 中至少有 $n+2$ 个互异的零点 $x,x_0,\cdots,x_n$。

由 Rolle 定理，$\varphi'(t)$ 在这 $n+2$ 个零点两两之间至少各有 $1$ 个零点，共至少 $n+1$ 个零点；再对 $\varphi'$ 用 Rolle 定理，得 $\varphi''$ 至少 $n$ 个零点；如此反复应用 $n+1$ 次，可知 $\varphi^{(n+1)}(t)$ 在 $(a,b)$ 内至少有一个零点 $\xi$。

因为 $p_n$ 是次数不超过 $n$ 的多项式，$p_n^{(n+1)}\equiv0$；而 $\omega_{n+1}$ 是首一的 $n+1$ 次多项式，$\omega_{n+1}^{(n+1)}(t)\equiv(n+1)!$。所以
$$0=\varphi^{(n+1)}(\xi)=f^{(n+1)}(\xi)-0-K\cdot(n+1)!,$$
即 $K=\frac{f^{(n+1)}(\xi)}{(n+1)!}$。代回 $K$ 的定义得
$$R_n(x)=f(x)-p_n(x)=K\,\omega_{n+1}(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\,\omega_{n+1}(x),\qquad \xi\in(a,b).$$`,
      explanation: String.raw`该余项公式是插值误差估计的基础；当 $|f^{(n+1)}(x)|\le M_{n+1}$ 时 $|R_n(x)|\le\frac{M_{n+1}}{(n+1)!}|\omega_{n+1}(x)|$。高次插值可能发生 Runge 现象，故选低次分段插值。`,
    },
    {
      id: "num-e05",
      subject: "计算方法",
      chapter: "第3章 函数基本逼近（二）——最佳逼近",
      source: "黄云清等《数值计算方法》第二版 第3章 §3.6 最佳平方逼近与正交多项式",
      type: "essay",
      difficulty: 2,
      question: String.raw`在区间 $[0,1]$ 上取权函数 $\rho(x)\equiv1$，求 $f(x)=\sqrt x$ 的一次最佳平方逼近多项式 $P(x)=a_0+a_1x$，并求平方误差 $\|f-P\|_2^2$。`,
      hints: [
        String.raw`取基 $\varphi_0=1,\ \varphi_1=x$，内积 $(g,h)=\int_0^1\rho(x)g(x)h(x)\,\mathrm{d}x$。法方程组为 $\begin{pmatrix}(\varphi_0,\varphi_0)&(\varphi_0,\varphi_1)\\(\varphi_1,\varphi_0)&(\varphi_1,\varphi_1)\end{pmatrix}\begin{pmatrix}a_0\\a_1\end{pmatrix}=\begin{pmatrix}(\varphi_0,f)\\(\varphi_1,f)\end{pmatrix}$。`,
        String.raw`算出 $(\varphi_0,\varphi_0)=1$，$(\varphi_0,\varphi_1)=\frac12$，$(\varphi_1,\varphi_1)=\frac13$，$(\varphi_0,f)=\frac23$，$(\varphi_1,f)=\frac25$；平方误差 $\delta^2=\|f\|_2^2-\sum_{k=0}^1a_k(\varphi_k,f)$。`,
      ],
      steps: [
        { text: String.raw`写出法方程组 $\begin{cases}a_0+\frac12a_1=\frac23\\ \frac12a_0+\frac13a_1=\frac25\end{cases}$`, points: 6 },
        { text: String.raw`解方程组得 $a_0=\frac{4}{15}$，$a_1=\frac45$，即 $P(x)=\frac{4}{15}+\frac45x$`, points: 6 },
        { text: String.raw`$\|f\|_2^2=\int_0^1x\,\mathrm{d}x=\frac12$，$\sum a_k(\varphi_k,f)=\frac{4}{15}\cdot\frac23+\frac45\cdot\frac25=\frac{112}{225}$`, points: 5 },
        { text: String.raw`$\|f-P\|_2^2=\frac12-\frac{112}{225}=\frac{1}{450}$`, points: 3 },
      ],
      answer: String.raw`取 $\varphi_0(x)=1$，$\varphi_1(x)=x$，内积 $(g,h)=\int_0^1g(x)h(x)\,\mathrm{d}x$。计算
$$(\varphi_0,\varphi_0)=1,\quad (\varphi_0,\varphi_1)=(\varphi_1,\varphi_0)=\int_0^1x\,\mathrm{d}x=\frac12,\quad (\varphi_1,\varphi_1)=\int_0^1x^2\,\mathrm{d}x=\frac13,$$
$$(\varphi_0,f)=\int_0^1\sqrt x\,\mathrm{d}x=\frac23,\qquad (\varphi_1,f)=\int_0^1x^{3/2}\,\mathrm{d}x=\frac25.$$
法方程组为
$$\begin{cases}a_0+\frac12a_1=\frac23,\\ \frac12a_0+\frac13a_1=\frac25.\end{cases}$$
由第一式 $a_0=\frac23-\frac12a_1$，代入第二式：
$$\frac13-\frac14a_1+\frac13a_1=\frac25\quad\Longrightarrow\quad\frac1{12}a_1=\frac25-\frac13=\frac1{15}\quad\Longrightarrow\quad a_1=\frac45,$$
从而 $a_0=\frac23-\frac25=\frac4{15}$。故
$$P(x)=\frac4{15}+\frac45x.$$
平方误差为
$$\|f-P\|_2^2=\|f\|_2^2-\sum_{k=0}^1a_k(\varphi_k,f)=\int_0^1x\,\mathrm{d}x-\left(\frac4{15}\cdot\frac23+\frac45\cdot\frac25\right)=\frac12-\left(\frac8{45}+\frac8{25}\right)=\frac12-\frac{112}{225}=\frac1{450}.$$`,
      explanation: String.raw`性质：最佳平方逼近多项式的误差与所有基函数正交，即 $(f-P,\varphi_k)=0$，这正是法方程的来源，也给出 $\|f-P\|^2=\|f\|^2-\sum a_k(\varphi_k,f)$。`,
    },
    {
      id: "num-e06",
      subject: "计算方法",
      chapter: "第2章 函数基本逼近（一）——插值逼近",
      source: "黄云清等《数值计算方法》第二版 第2章 §2.6 插值技术的应用：数值积分与数值微分（梯形公式与 Simpson 公式余项）",
      type: "essay",
      difficulty: 1,
      question: String.raw`用梯形公式与 Simpson 公式计算定积分
$$I=\int_0^1 e^x\,\mathrm{d}x,$$
写出两个公式的余项，并分别估计绝对误差限，比较两者的精度。`,
      hints: [
        String.raw`梯形公式 $T=\frac{b-a}{2}\bigl[f(a)+f(b)\bigr]$，余项 $R_T=-\frac{(b-a)^3}{12}f''(\xi)$。`,
        String.raw`Simpson 公式 $S=\frac{b-a}{6}\bigl[f(a)+4f(\frac{a+b}{2})+f(b)\bigr]$，余项 $R_S=-\frac{(b-a)^5}{2880}f^{(4)}(\eta)$；对 $f(x)=e^x$，各阶导数都是 $e^x$。`,
      ],
      steps: [
        { text: String.raw`$f(x)=e^x$，$I=e-1$，$f''(x)=f^{(4)}(x)=e^x$ 在 $[0,1]$ 上单调递增`, points: 3 },
        { text: String.raw`梯形公式：$T=\frac12(1+e)\approx1.859141$，余项 $R_T=-\frac{e^\xi}{12}$，$|R_T|\le\frac e{12}\approx0.226523$`, points: 6 },
        { text: String.raw`Simpson 公式：$S=\frac16(1+4e^{1/2}+e)\approx1.718861$，余项 $R_S=-\frac{e^\eta}{2880}$，$|R_S|\le\frac e{2880}\approx0.0009438$`, points: 7 },
        { text: String.raw`实际误差 $I-T\approx-0.140859$，$I-S\approx-0.0005793$；Simpson 公式的误差限约为梯形公式的 $\frac{1}{240}$，精度高得多`, points: 4 },
      ],
      answer: String.raw`记 $f(x)=e^x$，则 $f^{(k)}(x)=e^x$，精确值 $I=e-1\approx1.718281828$。

(1) 梯形公式：
$$T=\frac{1-0}{2}\bigl[f(0)+f(1)\bigr]=\frac{1+e}{2}\approx1.859140914,$$
其余项为
$$R_T=I-T=-\frac{(1-0)^3}{12}f''(\xi)=-\frac{e^\xi}{12},\qquad \xi\in(0,1).$$
因为 $e^\xi\le e$，所以 $|R_T|\le\frac e{12}\approx0.226523$。实际误差 $I-T\approx-0.140859$。

(2) Simpson 公式：
$$S=\frac{1-0}{6}\left[f(0)+4f\left(\tfrac12\right)+f(1)\right]=\frac{1+4\sqrt e+e}{6}\approx1.718861152,$$
其余项为
$$R_S=I-S=-\frac{(1-0)^5}{2880}f^{(4)}(\eta)=-\frac{e^\eta}{2880},\qquad \eta\in(0,1),$$
故 $|R_S|\le\frac e{2880}\approx0.000943848$。实际误差 $I-S\approx-0.000579323$。

比较：$|R_S|$ 的误差限约为 $|R_T|$ 的 $1/240$，实际误差也小得多，说明在光滑函数上 Simpson 公式（代数精度 $3$）比梯形公式（代数精度 $1$）精度高。`,
      explanation: String.raw`两个余项都带负号，因为 $e^x$ 是凸函数，梯形公式高估积分；$e^x$ 的四阶导数仍为正，Simpson 公式也高估积分。`,
    },
    {
      id: "num-e07",
      subject: "计算方法",
      chapter: "第2章 函数基本逼近（一）——插值逼近",
      source: "黄云清等《数值计算方法》第二版 第2章 §2.6 插值技术的应用：数值积分与数值微分（Richardson 外推与 Romberg 求积法）",
      type: "essay",
      difficulty: 2,
      question: String.raw`用复化梯形公式分别取步长 $h=1,\ \frac12,\ \frac14$ 计算
$$I=\int_0^1\frac{4}{1+x^2}\,\mathrm{d}x,$$
得 $T_1,T_2,T_4$（下标为子区间个数）。再用 Romberg 外推公式计算 $S_1,S_2,C_1$，并说明它们与 $\pi$ 的关系。`,
      hints: [
        String.raw`复化梯形公式 $T_n=h\left[\frac12f(0)+\sum_{i=1}^{n-1}f(x_i)+\frac12f(1)\right]$，$h=\frac1n$；被积函数 $f(x)=\frac4{1+x^2}$。`,
        String.raw`若 $T(h)=I+c_2h^2+O(h^4)$，则 $\frac{4T(h/2)-T(h)}3=I+O(h^4)$；这就是 Simpson 序列 $S$。再把 $S$ 作同样的外推：$C=\frac{16S(h/2)-S(h)}{15}$。`,
      ],
      steps: [
        { text: String.raw`$T_1=\frac12\bigl(f(0)+f(1)\bigr)=\frac12(4+2)=3$`, points: 4 },
        { text: String.raw`$T_2=\frac14\bigl(f(0)+2f(\frac12)+f(1)\bigr)=\frac14(4+2\cdot3.2+2)=3.1$`, points: 4 },
        { text: String.raw`$T_4=\frac18\bigl(f(0)+2[f(\frac14)+f(\frac12)+f(\frac34)]+f(1)\bigr)=\frac18(6+2\cdot9.524705882)\approx3.131176471$`, points: 5 },
        { text: String.raw`$S_1=\frac{4T_2-T_1}{3}=\frac{12.4-3}{3}\approx3.133333333$，$S_2=\frac{4T_4-T_2}{3}\approx3.141568627$`, points: 4 },
        { text: String.raw`$C_1=\frac{16S_2-S_1}{15}\approx3.142117647$；$S_2,C_1$ 都逼近 $\pi\approx3.141592654$，$C_1$ 与 $\pi$ 相差约 $5.25\times10^{-4}$`, points: 3 },
      ],
      answer: String.raw`被积函数 $f(x)=\frac4{1+x^2}$，节点值为 $f(0)=4$，$f(\frac14)=\frac{64}{17}\approx3.764705882$，$f(\frac12)=\frac{16}{5}=3.2$，$f(\frac34)=\frac{64}{25}=2.56$，$f(1)=2$。

(1) 复化梯形：
$$T_1=\frac12\bigl[f(0)+f(1)\bigr]=\frac{4+2}{2}=3;$$
$$T_2=\frac14\left[f(0)+2f\left(\tfrac12\right)+f(1)\right]=\frac{4+6.4+2}{4}=3.1;$$
$$T_4=\frac18\left[f(0)+2\left(f\left(\tfrac14\right)+f\left(\tfrac12\right)+f\left(\tfrac34\right)\right)+f(1)\right]=\frac{4+2(3.764705882+3.2+2.56)+2}{8}\approx3.131176471.$$

(2) Romberg 外推。由 $T(h)=I+c_2h^2+O(h^4)$ 消去 $h^2$ 项：
$$S_1=\frac{4T_2-T_1}{3}=\frac{4\times3.1-3}{3}=\frac{9.4}{3}\approx3.133333333,$$
$$S_2=\frac{4T_4-T_2}{3}=\frac{4\times3.131176471-3.1}{3}\approx3.141568627.$$
注意 $S_1,S_2$ 正是步长为 $1,\frac12$ 的 Simpson 序列。再消去 $h^4$ 项：
$$C_1=\frac{16S_2-S_1}{15}=\frac{16\times3.141568627-3.133333333}{15}\approx3.142117647.$$

因为 $I=\int_0^1\frac4{1+x^2}\,\mathrm{d}x=4\arctan1=\pi$，所以 $S_2$ 与 $C_1$ 都是 $\pi$ 的近似值：$S_2\approx3.141568627$，$C_1\approx3.142117647$，而 $\pi\approx3.141592654$。$C_1$ 的误差约 $5.25\times10^{-4}$。`,
      explanation: String.raw`Romberg 表：$T$ 列是复化梯形，$S$ 列是复化 Simpson（$O(h^4)$），$C$ 列是复化 Cotes（$O(h^6)$）；每一步外推都把精度阶提高 $2$ 阶。`,
    },
    {
      id: "num-e08",
      subject: "计算方法",
      chapter: "第4章 线性代数方程组求解",
      source: "黄云清等《数值计算方法》第二版 第4章 §4.2 Gauss 消去法、矩阵分解（Doolittle 分解）",
      type: "essay",
      difficulty: 1,
      question: String.raw`对矩阵
$$A=\begin{pmatrix}2&1&1\\4&-6&0\\-2&7&2\end{pmatrix}$$
作 Doolittle 分解 $A=LU$（$L$ 为单位下三角矩阵，$U$ 为上三角矩阵），并用它求解方程组
$$\begin{cases}2x_1+x_2+x_3=7,\\4x_1-6x_2=-8,\\-2x_1+7x_2+2x_3=18.\end{cases}$$`,
      hints: [
        String.raw`按 Doolittle 算法逐行求 $U$、逐列求 $L$：先由 $a_{ij}=\sum_{k=1}^{\min(i,j)}l_{ik}u_{kj}$ 与 $l_{ii}=1$ 依次计算。`,
        String.raw`解 $Ax=b$ 转化为解 $Ly=b$（前代）与 $Ux=y$（回代）。`,
      ],
      steps: [
        { text: String.raw`Doolittle 分解：$U$ 的第一行为 $(2,1,1)$；$l_{21}=4/2=2$，$l_{31}=-2/2=-1$`, points: 5 },
        { text: String.raw`继续算得 $U$ 的第二行为 $(0,-8,-2)$；由 $l_{32}u_{22}=a_{32}-l_{31}u_{12}=7-(-1)\cdot1=8$ 及 $u_{22}=-8$ 得 $l_{32}=-1$，进而 $u_{33}=1$`, points: 6 },
        { text: String.raw`$L=\begin{pmatrix}1&0&0\\2&1&0\\-1&-1&1\end{pmatrix}$，$U=\begin{pmatrix}2&1&1\\0&-8&-2\\0&0&1\end{pmatrix}$`, points: 4 },
        { text: String.raw`前代 $Ly=b$ 得 $y=(7,-22,3)^T$；回代 $Ux=y$ 得 $x=(1,2,3)^T$`, points: 5 },
      ],
      answer: String.raw`设 $A=LU$，其中 $L$ 为单位下三角矩阵，$U$ 为上三角矩阵。按 Doolittle 算法：

第一步，$U$ 的第一行等于 $A$ 的第一行：
$$U_{1\cdot}=(2,\ 1,\ 1);$$
由 $l_{i1}u_{11}=a_{i1}$ 得 $l_{21}=\frac42=2$，$l_{31}=\frac{-2}{2}=-1$。

第二步，
$$u_{22}=a_{22}-l_{21}u_{12}=-6-2\cdot1=-8,\qquad u_{23}=a_{23}-l_{21}u_{13}=0-2\cdot1=-2,$$
$$l_{32}=\frac{a_{32}-l_{31}u_{12}}{u_{22}}=\frac{7-(-1)\cdot1}{-8}=\frac8{-8}=-1.$$
第三步，
$$u_{33}=a_{33}-l_{31}u_{13}-l_{32}u_{23}=2-(-1)\cdot1-(-1)(-2)=2+1-2=1.$$
所以
$$L=\begin{pmatrix}1&0&0\\2&1&0\\-1&-1&1\end{pmatrix},\\qquad U=\begin{pmatrix}2&1&1\\0&-8&-2\\0&0&1\end{pmatrix}.$$
（验证 $LU=A$：第二行 $2(2,1,1)+(0,-8,-2)=(4,-6,0)$；第三行 $-(2,1,1)-(0,-8,-2)+(0,0,1)=(-2,7,2)$。）

解 $Ly=b$：
$$y_1=7,\\qquad 2y_1+y_2=-8\\Rightarrow y_2=-22,\\qquad -y_1-y_2+y_3=18\\Rightarrow y_3=3.$$
解 $Ux=y$：
$$x_3=3,\\qquad -8x_2-2x_3=-22\\Rightarrow x_2=2,\\qquad 2x_1+x_2+x_3=7\\Rightarrow x_1=1.$$
故 $x=(1,2,3)^T$。`,
      explanation: String.raw`Doolittle 分解要求各阶顺序主子式非零；本题 $A$ 的各阶顺序主子式为 $2,\ -20,\ -20$，均非零，分解存在且唯一。`,
    },
    {
      id: "num-e09",
      subject: "计算方法",
      chapter: "第4章 线性代数方程组求解",
      source: "黄云清等《数值计算方法》第二版 第4章 §4.1 预备知识（矩阵范数与条件数）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$。求 $\|A\|_1,\ \|A\|_\infty,\ \|A\|_2$，以及 $\mathrm{cond}_1(A)$、$\mathrm{cond}_\infty(A)$、$\mathrm{cond}_2(A)$。`,
      hints: [
        String.raw`$\|A\|_1$ 为列和范数（各列绝对值之和的最大值），$\|A\|_\infty$ 为行和范数；$\|A\|_2=\sqrt{\lambda_{\max}(A^TA)}$，当 $A$ 对称时就是 $\max|\lambda_i|$。`,
        String.raw`先求 $A^{-1}=\frac15\begin{pmatrix}3&-1\\-1&2\end{pmatrix}$，再按定义求 $\|A^{-1}\|_p$；$\mathrm{cond}_p(A)=\|A\|_p\|A^{-1}\|_p$。`,
      ],
      steps: [
        { text: String.raw`$\|A\|_1=\max(2+1,\ 1+3)=4$，$\|A\|_\infty=\max(2+1,\ 1+3)=4$`, points: 4 },
        { text: String.raw`$A^{-1}=\frac15\begin{pmatrix}3&-1\\-1&2\end{pmatrix}$，$\|A^{-1}\|_1=\|A^{-1}\|_\infty=\max(\frac45,\frac35)=\frac45$`, points: 5 },
        { text: String.raw`$\mathrm{cond}_1(A)=\mathrm{cond}_\infty(A)=4\cdot\frac45=\frac{16}{5}=3.2$`, points: 4 },
        { text: String.raw`$A$ 对称，特征值 $\lambda_{1,2}=\frac{5\pm\sqrt5}{2}$；$\|A\|_2=\frac{5+\sqrt5}{2}$，$\|A^{-1}\|_2=\frac{2}{5-\sqrt5}=\frac{5+\sqrt5}{10}$`, points: 4 },
        { text: String.raw`$\mathrm{cond}_2(A)=\frac{5+\sqrt5}{5-\sqrt5}=\frac{3+\sqrt5}{2}\approx2.618$`, points: 3 },
      ],
      answer: String.raw`(1) 列和范数与行和范数：
$$\|A\|_1=\max\{|2|+|1|,\ |1|+|3|\}=4,\\qquad \|A\|_\infty=\max\{|2|+|1|,\ |1|+|3|\}=4.$$

(2) 求逆：$\det A=6-1=5$，
$$A^{-1}=\frac15\begin{pmatrix}3&-1\\-1&2\end{pmatrix}.$$
于是
$$\|A^{-1}\|_1=\max\left\{\frac{3+1}{5},\ \frac{1+2}{5}\right\}=\frac45,\\qquad \|A^{-1}\|_\infty=\max\left\{\frac{3+1}{5},\ \frac{1+2}{5}\right\}=\frac45.$$
所以
$$\mathrm{cond}_1(A)=\|A\|_1\|A^{-1}\|_1=4\cdot\frac45=\frac{16}{5},\\qquad \mathrm{cond}_\infty(A)=4\cdot\frac45=\frac{16}{5}.$$

(3) 因为 $A$ 实对称，$\|A\|_2=\max_i|\lambda_i|$。特征方程
$$(2-\lambda)(3-\lambda)-1=\lambda^2-5\lambda+5=0,$$
得 $\lambda_{1,2}=\frac{5\pm\sqrt5}{2}$，故
$$\|A\|_2=\frac{5+\sqrt5}{2},\\qquad \|A^{-1}\|_2=\frac{1}{\lambda_{\min}}=\frac{2}{5-\sqrt5}=\frac{5+\sqrt5}{10}.$$
因此
$$\mathrm{cond}_2(A)=\frac{\lambda_{\max}}{\lambda_{\min}}=\frac{5+\sqrt5}{5-\sqrt5}=\frac{(5+\sqrt5)^2}{20}=\frac{3+\sqrt5}{2}\approx2.618.$$`,
      explanation: String.raw`本题 $A$ 对称，$\|A\|_1=\|A\|_\infty$、$\mathrm{cond}_1=\mathrm{cond}_\infty$；一般矩阵这些量可以不同。条件数越大，方程组对扰动越敏感。`,
    },
    {
      id: "num-e10",
      subject: "计算方法",
      chapter: "第4章 线性代数方程组求解",
      source: "黄云清等《数值计算方法》第二版 第4章 §4.4 迭代方法（Jacobi 与 Gauss-Seidel 迭代）",
      type: "essay",
      difficulty: 1,
      question: String.raw`对方程组
$$\begin{cases}10x_1-x_2+2x_3=6,\\-x_1+10x_2-x_3=20,\\2x_1-x_2+10x_3=-10,\end{cases}$$
写出 Jacobi 迭代与 Gauss-Seidel 迭代的分量形式，取初值 $x^{(0)}=(0,0,0)^T$ 计算第一次迭代结果，并判断两种迭代是否收敛。`,
      hints: [
        String.raw`从第 $i$ 个方程解出 $x_i$；Jacobi 迭代右边全用旧值 $x^{(k)}$，Gauss-Seidel 迭代一旦算出新分量就立即代入后面的方程。`,
        String.raw`系数矩阵按行严格对角占优：$|a_{ii}|>\sum_{j\neq i}|a_{ij}|$。严格对角占优时 Jacobi 迭代与 Gauss-Seidel 迭代都收敛。`,
      ],
      steps: [
        { text: String.raw`Jacobi 分量形式：$x_1^{(k+1)}=\frac{6+x_2^{(k)}-2x_3^{(k)}}{10}$，$x_2^{(k+1)}=\frac{20+x_1^{(k)}+x_3^{(k)}}{10}$，$x_3^{(k+1)}=\frac{-10-2x_1^{(k)}+x_2^{(k)}}{10}$`, points: 5 },
        { text: String.raw`初值 $(0,0,0)$ 代入得 $x^{(1)}=(0.6,\ 2,\ -1)^T$`, points: 4 },
        { text: String.raw`Gauss-Seidel 分量形式：$x_1^{(k+1)}=\frac{6+x_2^{(k)}-2x_3^{(k)}}{10}$，$x_2^{(k+1)}=\frac{20+x_1^{(k+1)}+x_3^{(k)}}{10}$，$x_3^{(k+1)}=\frac{-10-2x_1^{(k+1)}+x_2^{(k+1)}}{10}$`, points: 5 },
        { text: String.raw`初值代入得 $x_1^{(1)}=0.6$，$x_2^{(1)}=2.06$，$x_3^{(1)}=-0.914$`, points: 3 },
        { text: String.raw`$A$ 按行严格对角占优（$10>1+2$ 等），故两种迭代对任意初值均收敛；且 Jacobi 迭代矩阵 $\|B_J\|_\infty=0.3<1$`, points: 3 },
      ],
      answer: String.raw`(1) Jacobi 迭代：从各方程解出对角元对应的未知量，右端全用旧值：
$$\begin{cases}x_1^{(k+1)}=\dfrac{6+x_2^{(k)}-2x_3^{(k)}}{10},\\[4pt]x_2^{(k+1)}=\dfrac{20+x_1^{(k)}+x_3^{(k)}}{10},\\[4pt]x_3^{(k+1)}=\dfrac{-10-2x_1^{(k)}+x_2^{(k)}}{10}.\end{cases}$$
取 $x^{(0)}=(0,0,0)^T$，得
$$x^{(1)}=\left(\frac{6}{10},\ \frac{20}{10},\ \frac{-10}{10}\right)^T=(0.6,\ 2,\ -1)^T.$$

(2) Gauss-Seidel 迭代：算出新分量后立即使用：
$$\begin{cases}x_1^{(k+1)}=\dfrac{6+x_2^{(k)}-2x_3^{(k)}}{10},\\[4pt]x_2^{(k+1)}=\dfrac{20+x_1^{(k+1)}+x_3^{(k)}}{10},\\[4pt]x_3^{(k+1)}=\dfrac{-10-2x_1^{(k+1)}+x_2^{(k+1)}}{10}.\end{cases}$$
从 $x^{(0)}=0$ 出发：
$$x_1^{(1)}=\frac{6}{10}=0.6,\\qquad x_2^{(1)}=\frac{20+0.6}{10}=2.06,\\qquad x_3^{(1)}=\frac{-10-2\times0.6+2.06}{10}=-0.914.$$

(3) 收敛性：系数矩阵
$$A=\begin{pmatrix}10&-1&2\\-1&10&-1\\2&-1&10\end{pmatrix}$$
按行严格对角占优：$10>1+2$，$10>1+1$，$10>2+1$。由收敛性定理，Jacobi 迭代与 Gauss-Seidel 迭代对任意初值均收敛。也可直接验证：Jacobi 迭代矩阵 $B_J=-D^{-1}(L+U)$ 满足 $\|B_J\|_\infty=\max\{0.3,\ 0.2,\ 0.3\}=0.3<1$。精确解为 $x=(1,2,-1)^T$。`,
      explanation: String.raw`严格对角占优是迭代收敛的充分条件而非必要条件；对 Gauss-Seidel 迭代，一般矩阵没有“系数对称”等附加条件时，严格对角占优仍足以保证收敛。`,
    },
    {
      id: "num-e11",
      subject: "计算方法",
      chapter: "第6章 矩阵特征值问题的解法",
      source: "黄云清等《数值计算方法》第二版 第6章 §6.2 乘幂法与反乘幂法",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $A=\begin{pmatrix}4&1\\1&2\end{pmatrix}$。取初始向量 $v_0=(1,0)^T$，用幂法计算按最大分量归一化的迭代序列 $u_k=Av_{k-1}$，$\mu_k=\max_i(u_k)_i$，$v_k=u_k/\mu_k$（$k=1,2,3$）。求 $A$ 的主特征值及对应特征向量，并说明幂法收敛速度由什么决定。`,
      hints: [
        String.raw`$A$ 的特征多项式为 $\lambda^2-6\lambda+7=0$，特征值 $\lambda_{1,2}=3\pm\sqrt2$，且 $|\lambda_1|>|\lambda_2|$。`,
        String.raw`幂法的基本思想：$v_k=A^kv_0/\mu$ 中 $|\lambda_1|^k$ 项占主导；归一化只是避免溢出。`],
      steps: [
        { text: String.raw`特征值 $\lambda_{1,2}=3\pm\sqrt2$，$|\lambda_1|=3+\sqrt2>|3-\sqrt2|=|\lambda_2|$，故幂法收敛到 $\lambda_1$ 对应的特征向量`, points: 4 },
        { text: String.raw`$k=1$：$u_1=(4,1)^T$，$\mu_1=4$，$v_1=(1,\ \frac14)^T$`, points: 3 },
        { text: String.raw`$k=2$：$u_2=(\frac{17}{4},\ \frac32)^T$，$\mu_2=\frac{17}{4}=4.25$，$v_2=(1,\ \frac{6}{17})^T$`, points: 5 },
        { text: String.raw`$k=3$：$u_3=(\frac{74}{17},\ \frac{29}{17})^T$，$\mu_3=\frac{74}{17}\approx4.352941$，$v_3=(1,\ \frac{29}{74})^T$`, points: 4 },
        { text: String.raw`极限 $\lambda_1=3+\sqrt2\approx4.414214$，特征向量 $(1,\ \sqrt2-1)^T$；收敛速度由比值 $\left|\frac{\lambda_2}{\lambda_1}\right|=\frac{3-\sqrt2}{3+\sqrt2}=\frac{11-6\sqrt2}{7}\approx0.3592$ 决定`, points: 4 },
      ],
      answer: String.raw`$A$ 的特征方程为
$$\det(\lambda I-A)=\begin{vmatrix}\lambda-4&-1\\-1&\lambda-2\end{vmatrix}=(\lambda-4)(\lambda-2)-1=\lambda^2-6\lambda+7=0,$$
故特征值 $\lambda_1=3+\sqrt2\approx4.414214$，$\lambda_2=3-\sqrt2\approx1.585786$，且 $|\lambda_1|>|\lambda_2|$，$A$ 为实对称矩阵，幂法收敛，极限为 $\lambda_1$ 及对应特征向量。

按归一化幂法迭代：
- $k=1$：
$$u_1=Av_0=\begin{pmatrix}4&1\\1&2\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix}=\begin{pmatrix}4\\1\end{pmatrix},\quad \mu_1=4,\quad v_1=\begin{pmatrix}1\\1/4\end{pmatrix}.$$
- $k=2$：
$$u_2=Av_1=\begin{pmatrix}4+1/4\\1+2/4\end{pmatrix}=\begin{pmatrix}17/4\\3/2\end{pmatrix},\quad \mu_2=\frac{17}{4}=4.25,\quad v_2=\begin{pmatrix}1\\6/17\end{pmatrix}.$$
- $k=3$：
$$u_3=Av_2=\begin{pmatrix}4+6/17\\1+12/17\end{pmatrix}=\begin{pmatrix}74/17\\29/17\end{pmatrix},\quad \mu_3=\frac{74}{17}\approx4.352941,\quad v_3=\begin{pmatrix}1\\29/74\end{pmatrix}.$$

对 $\lambda_1=3+\sqrt2$，解 $(4-\lambda_1)x+y=0$ 得 $y=(\lambda_1-4)x=(\sqrt2-1)x$，故对应特征向量可取
$$v=\begin{pmatrix}1\\ \sqrt2-1\end{pmatrix}\approx\begin{pmatrix}1\\0.414214\end{pmatrix}.$$
可见 $\mu_k:4\to4.25\to4.352941\to\cdots\to4.414214$，$v_k$ 的第二个分量 $\frac14\to\frac6{17}\approx0.352941\to\frac{29}{74}\approx0.391892\to\cdots\to\sqrt2-1\approx0.414214$。

收敛速度由次主特征值与主特征值之比决定：
$$\left|\frac{\lambda_2}{\lambda_1}\right|=\frac{3-\sqrt2}{3+\sqrt2}=\frac{(3-\sqrt2)^2}{9-2}=\frac{11-6\sqrt2}{7}\approx0.359245.$$`,
      explanation: String.raw`幂法每步的误差约按 $|\lambda_2/\lambda_1|$ 缩小；当 $|\lambda_2/\lambda_1|$ 接近 $1$ 时收敛很慢，可用原点位移（反幂法）加速。`,
    },
    {
      id: "num-e12",
      subject: "计算方法",
      chapter: "第6章 矩阵特征值问题的解法",
      source: "黄云清等《数值计算方法》第二版 第6章 §6.5 实对称矩阵特征值问题的解法（6.5.1 Jacobi 方法）",
      type: "essay",
      difficulty: 2,
      question: String.raw`用 Jacobi 旋转法将对称矩阵
$$A=\begin{pmatrix}5&2\\2&2\end{pmatrix}$$
正交对角化：求平面旋转矩阵 $R$ 使 $R^{\mathrm T}AR$ 为对角矩阵，并写出 $A$ 的特征值。`,
      hints: [
        String.raw`设 $R=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$，则 $(R^{\mathrm T}AR)_{12}=\frac{a_{22}-a_{11}}2\sin2\theta+a_{12}\cos2\theta$；令其为零得 $\tan2\theta=\frac{2a_{12}}{a_{11}-a_{22}}$。`,
        String.raw`由 $\tan2\theta=\frac43$ 得 $\cos2\theta=\frac35$，$\sin2\theta=\frac45$，再用半角公式求 $\cos\theta,\sin\theta$。`],
      steps: [
        { text: String.raw`令非对角元为零：$\tan2\theta=\dfrac{2a_{12}}{a_{11}-a_{22}}=\dfrac{4}{3}$，取 $2\theta$ 在第一象限，得 $\cos2\theta=\dfrac35$，$\sin2\theta=\dfrac45$`, points: 6 },
        { text: String.raw`$\cos\theta=\sqrt{\frac{1+\cos2\theta}{2}}=\frac{2}{\sqrt5}$，$\sin\theta=\sqrt{\frac{1-\cos2\theta}{2}}=\frac{1}{\sqrt5}$`, points: 5 },
        { text: String.raw`$R=\begin{pmatrix}2/\sqrt5&-1/\sqrt5\\1/\sqrt5&2/\sqrt5\end{pmatrix}$`, points: 4 },
        { text: String.raw`计算 $R^{\mathrm T}AR=\begin{pmatrix}6&0\\0&1\end{pmatrix}$，故特征值为 $6,1$`, points: 5 },
      ],
      answer: String.raw`设
$$R=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix},\qquad c=\cos\theta,\ s=\sin\theta.$$
直接计算
$$R^{\mathrm T}AR=\begin{pmatrix}c&s\\-s&c\end{pmatrix}\begin{pmatrix}5&2\\2&2\end{pmatrix}\begin{pmatrix}c&-s\\s&c\end{pmatrix}.$$
其 $(1,2)$ 元为
$$(R^{\mathrm T}AR)_{12}=(a_{22}-a_{11})cs+a_{12}(c^2-s^2)=\frac{a_{22}-a_{11}}2\sin2\theta+a_{12}\cos2\theta.$$
令其为零：
$$\tan2\theta=\frac{2a_{12}}{a_{11}-a_{22}}=\frac{2\times2}{5-2}=\frac43.$$
取 $2\theta$ 为锐角，则 $\cos2\theta=\frac35$，$\sin2\theta=\frac45$。由半角公式
$$c^2=\frac{1+\cos2\theta}{2}=\frac45,\qquad s^2=\frac{1-\cos2\theta}{2}=\frac15,$$
取 $c=\frac{2}{\sqrt5}$，$s=\frac{1}{\sqrt5}$（同取负号得到的是同一个旋转的相反方向）。于是
$$R=\begin{pmatrix}2/\sqrt5&-1/\sqrt5\\1/\sqrt5&2/\sqrt5\end{pmatrix}.$$
验证：
$$AR=\begin{pmatrix}5&2\\2&2\end{pmatrix}\begin{pmatrix}2/\sqrt5&-1/\sqrt5\\1/\sqrt5&2/\sqrt5\end{pmatrix}=\frac1{\sqrt5}\begin{pmatrix}12&-1\\6&2\end{pmatrix},$$
$$R^{\mathrm T}AR=\frac1{\sqrt5}\begin{pmatrix}2&1\\-1&2\end{pmatrix}\cdot\frac1{\sqrt5}\begin{pmatrix}12&-1\\6&2\end{pmatrix}=\frac15\begin{pmatrix}30&0\\0&5\end{pmatrix}=\begin{pmatrix}6&0\\0&1\end{pmatrix}.$$
所以 $A$ 的特征值为 $\lambda_1=6$，$\lambda_2=1$，对应单位特征向量分别是 $R$ 的两列 $(2/\sqrt5,\ 1/\sqrt5)^{\mathrm T}$ 与 $(-1/\sqrt5,\ 2/\sqrt5)^{\mathrm T}$。`,
      explanation: String.raw`Jacobi 方法通过一系列平面旋转逐一消去非对角元，对称矩阵必可正交对角化；对 $2\times2$ 矩阵一次旋转即可对角化。`,
    },
    {
      id: "num-e13",
      subject: "计算方法",
      chapter: "第5章 非线性方程的数值解法",
      source: "黄云清等《数值计算方法》第二版 第5章 §5.3 Newton 类迭代方法",
      type: "essay",
      difficulty: 1,
      question: String.raw`用 Newton 法构造求 $\sqrt a$（$a>0$）的迭代公式，并证明该迭代是二阶收敛的。取 $a=2$，$x_0=1.5$，计算 $x_1,x_2$。`,
      hints: [
        String.raw`$\sqrt a$ 是 $f(x)=x^2-a$ 的正根，Newton 迭代 $x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)}$。`,
        String.raw`记误差 $e_k=x_k-\sqrt a$，把 $x_{k+1}-\sqrt a$ 通分并配成完全平方。`],
      steps: [
        { text: String.raw`取 $f(x)=x^2-a$，$f'(x)=2x$，得 $x_{k+1}=x_k-\frac{x_k^2-a}{2x_k}=\frac12\left(x_k+\frac a{x_k}\right)$`, points: 6 },
        { text: String.raw`$e_{k+1}=x_{k+1}-\sqrt a=\frac{x_k^2+a-2\sqrt a\,x_k}{2x_k}=\frac{(x_k-\sqrt a)^2}{2x_k}=\frac{e_k^2}{2x_k}$`, points: 7 },
        { text: String.raw`当 $x_k$ 位于 $\sqrt a$ 的某邻域（如 $x_k\ge\frac{\sqrt a}2$）时 $x_{k+1}-\sqrt a\le\frac1{\sqrt a}e_k^2$，故迭代二阶（平方）收敛`, points: 4 },
        { text: String.raw`$a=2$：$x_1=\frac12(1.5+\frac2{1.5})=\frac{17}{12}\approx1.416667$，$x_2=\frac12(\frac{17}{12}+\frac{24}{17})=\frac{577}{408}\approx1.4142157$`, points: 3 },
      ],
      answer: String.raw`(1) $\sqrt a$ 是方程 $f(x)=x^2-a=0$ 的正根，$f'(x)=2x$。Newton 迭代公式为
$$x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)}=x_k-\frac{x_k^2-a}{2x_k}=\frac12\left(x_k+\frac a{x_k}\right).$$

(2) 记 $e_k=x_k-\sqrt a$，则
$$e_{k+1}=x_{k+1}-\sqrt a=\frac12\left(x_k+\frac a{x_k}\right)-\sqrt a=\frac{x_k^2+a-2\sqrt a\,x_k}{2x_k}=\frac{(x_k-\sqrt a)^2}{2x_k}=\frac{e_k^2}{2x_k}.$$
若 $x_k$ 在 $\sqrt a$ 的邻域内且 $x_k\ge\frac{\sqrt a}2$，则 $\frac1{2x_k}\le\frac1{\sqrt a}$，于是
$$|e_{k+1}|\le\frac1{\sqrt a}e_k^2.$$
这说明误差按平方级别缩小，即迭代是二阶（平方）收敛的。

(3) 当 $a=2$ 时，$x_{k+1}=\frac12(x_k+\frac2{x_k})$。取 $x_0=1.5=\frac32$：
$$x_1=\frac12\left(\frac32+\frac{2}{3/2}\right)=\frac12\left(\frac32+\frac43\right)=\frac12\cdot\frac{17}{6}=\frac{17}{12}\approx1.416666667.$$
再由 $x_1=\frac{17}{12}$：
$$x_2=\frac12\left(\frac{17}{12}+\frac{2}{17/12}\right)=\frac12\left(\frac{17}{12}+\frac{24}{17}\right)=\frac12\cdot\frac{289+288}{204}=\frac{577}{408}\approx1.414215686.$$
与 $\sqrt2\approx1.414213562$ 相比，$x_2$ 的误差约为 $2.12\times10^{-6}$。`,
      explanation: String.raw`Newton 迭代公式 $x_{k+1}=\frac12(x_k+a/x_k)$ 也是求平方根的 Heron 公式；每迭代一次有效数字大约翻倍。`,
    },
    {
      id: "num-e14",
      subject: "计算方法",
      chapter: "第7章 常微分方程数值解法",
      source: "黄云清等《数值计算方法》第二版 第7章 §7.2 Euler 方法、§7.5 Runge-Kutta 方法",
      type: "essay",
      difficulty: 2,
      question: String.raw`对初值问题
$$y'=x+y,\qquad y(0)=1,$$
取步长 $h=0.1$，分别用 Euler 法、改进 Euler 法（Heun 法）和经典四阶 Runge-Kutta 法计算 $y(0.1)$ 的近似值，并与精确值比较。说明三种方法的局部截断误差阶。`,
      hints: [
        String.raw`Euler 法：$y_{n+1}=y_n+hf(x_n,y_n)$；改进 Euler 法：先用 Euler 法预测 $y_{n+1}^*=y_n+hf(x_n,y_n)$，再校正 $y_{n+1}=y_n+\frac h2[f(x_n,y_n)+f(x_{n+1},y_{n+1}^*)]$。`,
        String.raw`经典 RK4：$y_{n+1}=y_n+\frac h6(k_1+2k_2+2k_3+k_4)$，其中 $k_1=f(x_n,y_n)$，$k_2=f(x_n+\frac h2,y_n+\frac h2k_1)$，$k_3=f(x_n+\frac h2,y_n+\frac h2k_2)$，$k_4=f(x_n+h,y_n+hk_3)$。`,
        String.raw`精确解 $y=2e^x-x-1$（验证：$y'=2e^x-1$，$x+y=2e^x-1$）。`],
      steps: [
        { text: String.raw`精确解 $y=2e^x-x-1$，$y(0.1)=2e^{0.1}-1.1\approx1.110341836$`, points: 3 },
        { text: String.raw`Euler 法：$y_1=1+0.1(0+1)=1.1$，误差约 $-0.010342$；局部截断误差 $O(h^2)$（整体 $O(h)$）`, points: 5 },
        { text: String.raw`改进 Euler 法：$y_1^*=1.1$，$f(0.1,1.1)=1.2$，$y_1=1+\frac{0.1}2(1+1.2)=1.11$，误差约 $-0.000342$；局部截断误差 $O(h^3)$（整体 $O(h^2)$）`, points: 6 },
        { text: String.raw`RK4：$k_1=1$，$k_2=1.1$，$k_3=1.105$，$k_4=1.2105$，$y_1=1+\frac{0.1}6(1+2.2+2.21+1.2105)=1.110341667$，误差约 $1.7\times10^{-7}$；局部截断误差 $O(h^5)$（整体 $O(h^4)$）`, points: 6 },
      ],
      answer: String.raw`精确解：由 $y'=x+y$ 得 $(e^{-x}y)'=xe^{-x}$，积分得 $y=Ce^x-x-1$，由 $y(0)=1$ 得 $C=2$，故
$$y=2e^x-x-1,\qquad y(0.1)=2e^{0.1}-1.1\approx1.110341836.$$
记 $f(x,y)=x+y$，$x_0=0$，$y_0=1$，$h=0.1$，$x_1=0.1$。

(1) Euler 法：
$$y_1=y_0+hf(x_0,y_0)=1+0.1\times(0+1)=1.1.$$
误差 $y(0.1)-y_1\approx-0.010341836$。Euler 法局部截断误差为 $O(h^2)$，整体误差为 $O(h)$（一阶）。

(2) 改进 Euler 法（Heun 法）：先预测
$$y_1^*=y_0+hf(x_0,y_0)=1.1,$$
再校正：
$$y_1=y_0+\frac h2\bigl[f(x_0,y_0)+f(x_1,y_1^*)\bigr]=1+\frac{0.1}2\bigl[1+(0.1+1.1)\bigr]=1+0.05\times2.2=1.11.$$
误差 $y(0.1)-y_1\approx-0.000341836$。改进 Euler 法局部截断误差为 $O(h^3)$，整体误差为 $O(h^2)$（二阶）。

(3) 经典四阶 Runge-Kutta 法：
$$k_1=f(0,1)=1,$$
$$k_2=f(0.05,\ 1+0.05\times1)=f(0.05,1.05)=1.1,$$
$$k_3=f(0.05,\ 1+0.05\times1.1)=f(0.05,1.055)=1.105,$$
$$k_4=f(0.1,\ 1+0.1\times1.105)=f(0.1,1.1105)=1.2105.$$
所以
$$y_1=1+\frac{0.1}6\left[k_1+2k_2+2k_3+k_4\right]=1+\frac{0.1}6\times6.6205=1.110341667.$$
误差 $y(0.1)-y_1\approx1.69\times10^{-7}$。RK4 局部截断误差为 $O(h^5)$，整体误差为 $O(h^4)$（四阶）。

比较：在相同步长下，RK4 的误差最小，改进 Euler 法次之，Euler 法最大。`,
      explanation: String.raw`改进 Euler 法每步只需计算 $f$ 两次，是二阶显式 Runge-Kutta 法；RK4 每步计算 $f$ 四次，精度高、最常用。局部截断误差阶比整体误差阶高一阶。`,
    },
    {
      id: "num-e15",
      subject: "计算方法",
      chapter: "第3章 函数基本逼近（二）——最佳逼近",
      source: "黄云清等《数值计算方法》第二版 第3章 §3.8 离散情形的最佳平方逼近与最小二乘法",
      type: "essay",
      difficulty: 1,
      question: String.raw`已知实验数据
$$\begin{array}{c|cccc}x&0&1&2&3\\\hline y&1&3&4&6\end{array}$$
用最小二乘法求形如 $y=a+bx$ 的拟合直线，写出法方程组，并求平方误差（残差平方和）。`,
      hints: [
        String.raw`最小二乘要求 $Q(a,b)=\sum_{i=1}^n(y_i-a-bx_i)^2$ 最小，令 $\frac{\partial Q}{\partial a}=\frac{\partial Q}{\partial b}=0$ 得法方程组。`,
        String.raw`法方程组 $\begin{cases}na+b\sum x_i=\sum y_i,\\ a\sum x_i+b\sum x_i^2=\sum x_iy_i.\end{cases}$`],
      steps: [
        { text: String.raw`计算 $n=4$，$\sum x_i=6$，$\sum y_i=14$，$\sum x_i^2=0+1+4+9=14$，$\sum x_iy_i=0+3+8+18=29$`, points: 6 },
        { text: String.raw`法方程组 $\begin{cases}4a+6b=14,\\ 6a+14b=29,\end{cases}$ 即 $\begin{cases}2a+3b=7,\\ 6a+14b=29.\end{cases}$`, points: 5 },
        { text: String.raw`解得 $b=\frac85=1.6$，$a=\frac{11}{10}=1.1$，拟合直线 $y=1.1+1.6x$`, points: 5 },
        { text: String.raw`残差依次为 $-0.1,\ 0.3,\ -0.3,\ 0.1$，平方误差 $Q=0.01+0.09+0.09+0.01=0.2$`, points: 4 },
      ],
      answer: String.raw`设拟合直线为 $y=a+bx$，记
$$n=4,\quad \sum_{i=1}^4x_i=0+1+2+3=6,\quad \sum_{i=1}^4y_i=1+3+4+6=14,$$
$$\sum_{i=1}^4x_i^2=0^2+1^2+2^2+3^2=14,\quad \sum_{i=1}^4x_iy_i=0\cdot1+1\cdot3+2\cdot4+3\cdot6=3+8+18=29.$$
最小二乘法给出法方程组
$$\begin{cases}na+b\sum x_i=\sum y_i,\\ a\sum x_i+b\sum x_i^2=\sum x_iy_i,\end{cases}$$
即
$$\begin{cases}4a+6b=14,\\ 6a+14b=29.\end{cases}$$
第一式乘 $3$ 得 $12a+18b=42$，第二式乘 $2$ 得 $12a+28b=58$，相减得 $10b=16$，故
$$b=\frac85=1.6,\\qquad a=\frac{14-6b}{4}=\frac{14-9.6}{4}=\frac{4.4}{4}=1.1.$$
所以拟合直线为
$$y=1.1+1.6x.$$
各点残差 $\varepsilon_i=y_i-(a+bx_i)$：
$$\varepsilon_0=1-1.1=-0.1,\quad \varepsilon_1=3-2.7=0.3,\quad \varepsilon_2=4-4.3=-0.3,\quad \varepsilon_3=6-5.9=0.1.$$
平方误差为
$$Q=\sum_{i=1}^4\varepsilon_i^2=0.01+0.09+0.09+0.01=0.2.$$`,
      explanation: String.raw`法方程组的系数矩阵是对称正定的 Gram 矩阵；若数据点恰在一条直线上，则 $Q=0$。`,
    },

    /* ======================= 概率论与数理统计（邓集贤等《概率论及数理统计》第四版） ======================= */
    {
      id: "prob-e01",
      subject: "概率论与数理统计",
      chapter: "上册 第一章 随机事件和概率",
      source: "邓集贤等《概率论及数理统计》第四版 上册 第一章 §1.4 全概率公式与贝叶斯公式",
      type: "essay",
      difficulty: 1,
      question: String.raw`某数字通信系统发送端以概率 $0.6$ 发送信号 $0$、以概率 $0.4$ 发送信号 $1$。由于信道噪声，发送 $0$ 时误判为 $1$ 的概率为 $0.02$，发送 $1$ 时误判为 $0$ 的概率为 $0.01$。求：(1) 接收端收到信号 $0$ 的概率；(2) 在接收端收到信号 $0$ 的条件下，发送端确实发送了 $0$ 的概率。`,
      hints: [
        String.raw`记 $A=\{$发送 $0\}$，$B=\{$收到 $0\}$，则 $P(A)=0.6$，$P(B\mid A)=0.98$，$P(B\mid\bar A)=0.01$。`,
        String.raw`全概率公式 $P(B)=P(A)P(B\mid A)+P(\bar A)P(B\mid\bar A)$；贝叶斯公式 $P(A\mid B)=\frac{P(A)P(B\mid A)}{P(B)}$。`],
      steps: [
        { text: String.raw`设事件 $A=\{$发送 $0\}$，$B=\{$收到 $0\}$，写出 $P(A)=0.6,\ P(\bar A)=0.4,\ P(B\mid A)=0.98,\ P(B\mid\bar A)=0.01$`, points: 5 },
        { text: String.raw`由全概率公式 $P(B)=0.6\times0.98+0.4\times0.01=0.588+0.004=0.592$`, points: 7 },
        { text: String.raw`由贝叶斯公式 $P(A\mid B)=\frac{0.588}{0.592}=\frac{147}{148}\approx0.993243$`, points: 8 },
      ],
      answer: String.raw`记 $A=\{$发送信号 $0\}$，则 $\bar A=\{$发送信号 $1\}$；记 $B=\{$接收端收到信号 $0\}$。由题意
$$P(A)=0.6,\qquad P(\bar A)=0.4,$$
发送 $0$ 误判为 $1$ 的概率为 $0.02$，故 $P(B\mid A)=1-0.02=0.98$；发送 $1$ 误判为 $0$ 的概率为 $0.01$，即 $P(B\mid\bar A)=0.01$。

(1) 由全概率公式
$$P(B)=P(A)P(B\mid A)+P(\bar A)P(B\mid\bar A)=0.6\times0.98+0.4\times0.01=0.588+0.004=0.592.$$
所以接收端收到信号 $0$ 的概率为 $0.592$。

(2) 由贝叶斯公式
$$P(A\mid B)=\frac{P(A)P(B\mid A)}{P(B)}=\frac{0.6\times0.98}{0.592}=\frac{0.588}{0.592}=\frac{147}{148}\approx0.993243.$$
即在收到信号 $0$ 的条件下，发送端确实发送 $0$ 的概率约为 $99.32\%$。`,
      explanation: String.raw`贝叶斯公式的分子是“发送 $0$ 且收到 $0$”的联合概率，分母是“收到 $0$”的总概率（包含发送 $1$ 误判为 $0$ 的情形）。`,
    },
    {
      id: "prob-e02",
      subject: "概率论与数理统计",
      chapter: "上册 第二章 随机变量及其分布函数",
      source: "邓集贤等《概率论及数理统计》第四版 上册 第二章 §2.1 连续型随机变量及其密度函数、分布函数",
      type: "essay",
      difficulty: 1,
      question: String.raw`设连续型随机变量 $X$ 的概率密度为
$$f(x)=\begin{cases}cx^2,&0<x<1,\\0,&\text{其他}.\end{cases}$$
求：(1) 常数 $c$；(2) $X$ 的分布函数 $F(x)$；(3) $P(\frac13<X<\frac23)$；(4) $E(X)$ 与 $D(X)$。`,
      hints: [
        String.raw`由规范性 $\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x=1$ 求 $c$。`,
        String.raw`$F(x)=\int_{-\infty}^x f(t)\,\mathrm{d}t$，注意按 $x<0$、$0\le x<1$、$x\ge1$ 分段；$E(X)=\int_0^1x f(x)\,\mathrm{d}x$，$D(X)=E(X^2)-[E(X)]^2$。`],
      steps: [
        { text: String.raw`$\int_0^1cx^2\,\mathrm{d}x=\frac c3=1\Rightarrow c=3$`, points: 4 },
        { text: String.raw`$F(x)=0\ (x<0)$，$F(x)=\int_0^x3t^2\,\mathrm{d}t=x^3\ (0\le x<1)$，$F(x)=1\ (x\ge1)$`, points: 6 },
        { text: String.raw`$P(\frac13<X<\frac23)=F(\frac23)-F(\frac13)=\frac8{27}-\frac1{27}=\frac7{27}$`, points: 4 },
        { text: String.raw`$E(X)=\int_0^13x^3\,\mathrm{d}x=\frac34$，$E(X^2)=\int_0^13x^4\,\mathrm{d}x=\frac35$，$D(X)=\frac35-\frac9{16}=\frac3{80}$`, points: 6 },
      ],
      answer: String.raw`(1) 由概率密度的规范性
$$1=\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x=\int_0^1cx^2\,\mathrm{d}x=c\left[\frac{x^3}{3}\right]_0^1=\frac c3,$$
所以 $c=3$，即 $f(x)=3x^2$（$0<x<1$），其余处为 $0$。

(2) 分布函数 $F(x)=\int_{-\infty}^xf(t)\,\mathrm{d}t$。分段计算：
- 当 $x<0$ 时，$F(x)=0$；
- 当 $0\le x<1$ 时，$F(x)=\int_0^x3t^2\,\mathrm{d}t=x^3$；
- 当 $x\ge1$ 时，$F(x)=\int_0^13t^2\,\mathrm{d}t=1$。

故
$$F(x)=\begin{cases}0,&x<0,\\x^3,&0\le x<1,\\1,&x\ge1.\end{cases}$$

(3)
$$P\left(\frac13<X<\frac23\right)=F\left(\frac23\right)-F\left(\frac13\right)=\left(\frac23\right)^3-\left(\frac13\right)^3=\frac8{27}-\frac1{27}=\frac7{27}.$$

(4)
$$E(X)=\int_{-\infty}^{+\infty}xf(x)\,\mathrm{d}x=\int_0^1x\cdot3x^2\,\mathrm{d}x=\left[\frac{3x^4}{4}\right]_0^1=\frac34,$$
$$E(X^2)=\int_0^1x^2\cdot3x^2\,\mathrm{d}x=\left[\frac{3x^5}{5}\right]_0^1=\frac35,$$
$$D(X)=E(X^2)-[E(X)]^2=\frac35-\left(\frac34\right)^2=\frac35-\frac9{16}=\frac{48-45}{80}=\frac3{80}.$$`,
      explanation: String.raw`连续型随机变量的分布函数是连续的；在 $f(x)>0$ 的区间上 $F'(x)=f(x)$。求 $P(a<X<b)$ 时连续型端点是否取等号不影响结果。`,
    },
    {
      id: "prob-e03",
      subject: "概率论与数理统计",
      chapter: "上册 第二章 随机变量及其分布函数",
      source: "邓集贤等《概率论及数理统计》第四版 上册 第二章 §2.4 随机变量的函数及其分布函数",
      type: "essay",
      difficulty: 2,
      question: String.raw`设随机变量 $X\sim U(0,1)$，求 $Y=-2\ln X$ 的概率密度，并指出 $Y$ 服从什么分布、求 $E(Y)$。`,
      hints: [
        String.raw`先求分布函数：$F_Y(y)=P(Y\le y)=P(-2\ln X\le y)=P(X\ge e^{-y/2})$，注意 $y>0$ 时才有意义。`,
        String.raw`对 $F_Y(y)$ 求导得密度；或直接用单调变换公式 $f_Y(y)=f_X(h(y))|h'(y)|$，其中 $X=e^{-Y/2}$。`],
      steps: [
        { text: String.raw`当 $y\le0$ 时，$F_Y(y)=0$；当 $y>0$ 时，$F_Y(y)=P(X\ge e^{-y/2})=1-e^{-y/2}$`, points: 7 },
        { text: String.raw`求导得 $f_Y(y)=\frac12e^{-y/2}\ (y>0)$，$y\le0$ 时为 $0$`, points: 6 },
        { text: String.raw`故 $Y$ 服从参数为 $\frac12$ 的指数分布 $Y\sim\mathrm{Exp}(\frac12)$`, points: 3 },
        { text: String.raw`$E(Y)=\int_0^{+\infty}y\cdot\frac12e^{-y/2}\,\mathrm{d}y=2$（或由指数分布期望 $1/\lambda=2$）`, points: 4 },
      ],
      answer: String.raw`因为 $0<X<1$，所以 $\ln X<0$，$Y=-2\ln X>0$。当 $y\le0$ 时，$F_Y(y)=P(Y\le y)=0$。当 $y>0$ 时，
$$F_Y(y)=P(-2\ln X\le y)=P\left(\ln X\ge-\frac y2\right)=P\left(X\ge e^{-y/2}\right).$$
由于 $X\sim U(0,1)$，对 $0<e^{-y/2}<1$ 有
$$P\left(X\ge e^{-y/2}\right)=1-P\left(X<e^{-y/2}\right)=1-e^{-y/2}.$$
故
$$F_Y(y)=\begin{cases}0,&y\le0,\\1-e^{-y/2},&y>0.\end{cases}$$
求导得 $Y$ 的概率密度
$$f_Y(y)=\begin{cases}\frac12e^{-y/2},&y>0,\\0,&y\le0.\end{cases}$$
这正是参数 $\lambda=\frac12$ 的指数分布，即 $Y\sim\mathrm{Exp}(\frac12)$。其期望为
$$E(Y)=\int_0^{+\infty}y\cdot\frac12e^{-y/2}\,\mathrm{d}y=\frac12\cdot4=2$$
（因为 $\int_0^{+\infty}ye^{-y/2}\,\mathrm{d}y=2^2\Gamma(2)=4$），或直接由指数分布期望公式 $E(Y)=1/\lambda=2$。`,
      explanation: String.raw`一般地，若 $X\sim U(0,1)$，则 $-\ln X\sim\mathrm{Exp}(1)$，从而 $-2\ln X\sim\mathrm{Exp}(\frac12)$。这类变换常用于由均匀随机数生成指数随机数。`,
    },
    {
      id: "prob-e04",
      subject: "概率论与数理统计",
      chapter: "上册 第二章 随机变量及其分布函数",
      source: "邓集贤等《概率论及数理统计》第四版 上册 第二章 §2.2–§2.3 二维离散型随机变量、边缘分布与独立性；第三章 §3.3 多维随机变量的数字特征",
      type: "essay",
      difficulty: 1,
      question: String.raw`设二维离散型随机变量 $(X,Y)$ 的联合分布为
$$\begin{array}{c|cc}P&Y=0&Y=1\\\hline X=0&0.2&0.1\\X=1&0.3&0.4\end{array}$$
求 $X,Y$ 的边缘分布，判断 $X$ 与 $Y$ 是否独立，并求 $E(X)$、$E(Y)$、$\mathrm{Cov}(X,Y)$ 及相关系数 $\rho_{XY}$。`,
      hints: [
        String.raw`边缘分布：$P(X=i)=\sum_jP(X=i,Y=j)$，$P(Y=j)=\sum_iP(X=i,Y=j)$。`,
        String.raw`独立当且仅当对所有 $i,j$ 有 $P(X=i,Y=j)=P(X=i)P(Y=j)$；$E(XY)=\sum_{i,j}ij\,P(X=i,Y=j)$，$\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)$，$\rho_{XY}=\frac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)D(Y)}}$。`],
      steps: [
        { text: String.raw`$X$ 的边缘分布：$P(X=0)=0.3,\ P(X=1)=0.7$；$Y$ 的边缘分布：$P(Y=0)=0.5,\ P(Y=1)=0.5$`, points: 4 },
        { text: String.raw`$P(X=0)P(Y=0)=0.3\times0.5=0.15\neq P(X=0,Y=0)=0.2$，故 $X$ 与 $Y$ 不独立`, points: 4 },
        { text: String.raw`$E(X)=0.7,\ E(Y)=0.5$；$E(XY)=1\times1\times0.4=0.4$，$\mathrm{Cov}(X,Y)=0.4-0.7\times0.5=0.05$`, points: 5 },
        { text: String.raw`$D(X)=0.7\times0.3=0.21$，$D(Y)=0.5\times0.5=0.25$`, points: 3 },
        { text: String.raw`$\rho_{XY}=\dfrac{0.05}{\sqrt{0.21\times0.25}}=\dfrac{0.05}{\sqrt{0.0525}}=\dfrac1{\sqrt{21}}\approx0.218218$`, points: 4 },
      ],
      answer: String.raw`(1) 边缘分布。对行求和得 $X$ 的分布：
$$P(X=0)=0.2+0.1=0.3,\qquad P(X=1)=0.3+0.4=0.7.$$
对列求和得 $Y$ 的分布：
$$P(Y=0)=0.2+0.3=0.5,\qquad P(Y=1)=0.1+0.4=0.5.$$

(2) 独立性。因为
$$P(X=0,Y=0)=0.2\neq P(X=0)P(Y=0)=0.3\times0.5=0.15,$$
所以 $X$ 与 $Y$ 不独立。

(3) 数字特征：
$$E(X)=0\times0.3+1\times0.7=0.7,\qquad E(Y)=0\times0.5+1\times0.5=0.5.$$
由于 $X,Y$ 只取 $0,1$，只有 $X=1,Y=1$ 时 $XY=1$，故
$$E(XY)=1\times1\times P(X=1,Y=1)=0.4,$$
$$\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)=0.4-0.7\times0.5=0.4-0.35=0.05.$$
又 $X\sim B(1,0.7)$，$Y\sim B(1,0.5)$，所以
$$D(X)=0.7\times0.3=0.21,\qquad D(Y)=0.5\times0.5=0.25.$$
于是
$$\rho_{XY}=\frac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)D(Y)}}=\frac{0.05}{\sqrt{0.21\times0.25}}=\frac{0.05}{0.05\sqrt{21}}=\frac1{\sqrt{21}}\approx0.218218.$$`,
      explanation: String.raw`$X,Y$ 不独立但相关系数不为零；注意“不相关”只说明线性关系为零，而“不独立”更强。本题 $\rho_{XY}>0$ 但较小，说明只有较弱的正线性相关。`,
    },
    {
      id: "prob-e05",
      subject: "概率论与数理统计",
      chapter: "上册 第二章 随机变量及其分布函数",
      source: "邓集贤等《概率论及数理统计》第四版 上册 第二章 §2.2 二维连续型随机变量；第三章 §3.3 多维随机变量的数字特征",
      type: "essay",
      difficulty: 2,
      question: String.raw`设二维连续型随机变量 $(X,Y)$ 的联合概率密度为
$$f(x,y)=\begin{cases}x+y,&0<x<1,\ 0<y<1,\\0,&\text{其他}.\end{cases}$$
求：(1) $P(X+Y\le1)$；(2) $E(X)$ 与 $D(X)$；(3) $\mathrm{Cov}(X,Y)$ 与相关系数 $\rho_{XY}$。`,
      hints: [
        String.raw`$P(X+Y\le1)=\iint_{x+y\le1,\ 0<x,y<1}(x+y)\,\mathrm{d}x\,\mathrm{d}y$，积分区域是单位正方形内的下三角部分。`,
        String.raw`先求边缘密度 $f_X(x)=\int_0^1(x+y)\,\mathrm{d}y=x+\frac12$；$E(X)=\int_0^1x(x+\frac12)\,\mathrm{d}x$，$E(X^2)=\int_0^1x^2(x+\frac12)\,\mathrm{d}x$。`,
        String.raw`$E(XY)=\int_0^1\int_0^1xy(x+y)\,\mathrm{d}y\,\mathrm{d}x$；$\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)$，由对称性 $E(Y)=E(X)$、$D(Y)=D(X)$。`],
      steps: [
        { text: String.raw`$P(X+Y\le1)=\int_0^1\mathrm{d}x\int_0^{1-x}(x+y)\,\mathrm{d}y=\int_0^1(\frac12-\frac{x^2}2)\,\mathrm{d}x=\frac13$`, points: 6 },
        { text: String.raw`$f_X(x)=x+\frac12\ (0<x<1)$；$E(X)=\int_0^1x(x+\frac12)\,\mathrm{d}x=\frac13+\frac14=\frac7{12}$`, points: 5 },
        { text: String.raw`$E(X^2)=\int_0^1x^2(x+\frac12)\,\mathrm{d}x=\frac14+\frac16=\frac5{12}$，$D(X)=\frac5{12}-\frac{49}{144}=\frac{11}{144}$`, points: 4 },
        { text: String.raw`$E(XY)=\int_0^1\int_0^1xy(x+y)\,\mathrm{d}y\,\mathrm{d}x=\frac16+\frac16=\frac13$，$\mathrm{Cov}(X,Y)=\frac13-\frac{49}{144}=-\frac1{144}$`, points: 3 },
        { text: String.raw`$\rho_{XY}=\dfrac{-1/144}{11/144}=-\dfrac1{11}$`, points: 2 },
      ],
      answer: String.raw`(1) 积分区域为 $D=\{(x,y):0<x<1,\ 0<y<1-x\}$，所以
$$P(X+Y\le1)=\int_0^1\mathrm{d}x\int_0^{1-x}(x+y)\,\mathrm{d}y=\int_0^1\left[xy+\frac{y^2}{2}\right]_0^{1-x}\mathrm{d}x$$
$$=\int_0^1\left[x(1-x)+\frac{(1-x)^2}{2}\right]\mathrm{d}x=\int_0^1\left(\frac12-\frac{x^2}{2}\right)\mathrm{d}x=\left[\frac x2-\frac{x^3}{6}\right]_0^1=\frac12-\frac16=\frac13.$$

(2) $X$ 的边缘密度为
$$f_X(x)=\int_0^1(x+y)\,\mathrm{d}y=x+\frac12,\qquad 0<x<1.$$
于是
$$E(X)=\int_0^1x\left(x+\frac12\right)\mathrm{d}x=\int_0^1\left(x^2+\frac x2\right)\mathrm{d}x=\frac13+\frac14=\frac7{12},$$
$$E(X^2)=\int_0^1x^2\left(x+\frac12\right)\mathrm{d}x=\int_0^1\left(x^3+\frac{x^2}{2}\right)\mathrm{d}x=\frac14+\frac16=\frac5{12},$$
$$D(X)=E(X^2)-[E(X)]^2=\frac5{12}-\frac{49}{144}=\frac{60-49}{144}=\frac{11}{144}.$$

(3) 由 $f(x,y)$ 关于 $x,y$ 对称，$E(Y)=E(X)=\frac7{12}$，$D(Y)=D(X)=\frac{11}{144}$。而
$$E(XY)=\int_0^1\int_0^1xy(x+y)\,\mathrm{d}y\,\mathrm{d}x=\int_0^1\int_0^1(x^2y+xy^2)\,\mathrm{d}y\,\mathrm{d}x.$$
其中
$$\int_0^1\int_0^1x^2y\,\mathrm{d}y\,\mathrm{d}x=\left(\int_0^1x^2\,\mathrm{d}x\right)\left(\int_0^1y\,\mathrm{d}y\right)=\frac13\cdot\frac12=\frac16,$$
$$\int_0^1\int_0^1xy^2\,\mathrm{d}y\,\mathrm{d}x=\left(\int_0^1x\,\mathrm{d}x\right)\left(\int_0^1y^2\,\mathrm{d}y\right)=\frac12\cdot\frac13=\frac16,$$
故 $E(XY)=\frac13$。因此
$$\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)=\frac13-\frac7{12}\cdot\frac7{12}=\frac{48}{144}-\frac{49}{144}=-\frac1{144},$$
$$\rho_{XY}=\frac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)D(Y)}}=\frac{-1/144}{11/144}=-\frac1{11}\approx-0.090909.$$`,
      explanation: String.raw`虽然 $f(x,y)=x+y$ 不能分解为 $f_X(x)f_Y(y)$，$X,Y$ 不独立，但相关系数只有 $-\frac1{11}$，线性相关程度很弱。注意条件期望 $E(Y\mid X=x)=\frac{3x+2}{6x+3}$ 关于 $x$ 单调递减，所以 $X$ 大时 $Y$ 反而倾向取小，协方差为负。`,
    },
    {
      id: "prob-e06",
      subject: "概率论与数理统计",
      chapter: "上册 第二章 随机变量及其分布函数",
      source: "邓集贤等《概率论及数理统计》第四版 上册 第二章 §2.4 和的分布（卷积公式）",
      type: "essay",
      difficulty: 2,
      question: String.raw`设随机变量 $X$ 与 $Y$ 相互独立，且都服从参数为 $1$ 的指数分布，即
$$f_X(x)=\begin{cases}e^{-x},&x>0,\\0,&x\le0,\end{cases}\qquad f_Y(y)=\begin{cases}e^{-y},&y>0,\\0,&y\le0.\end{cases}$$
求 $Z=X+Y$ 的概率密度，并计算 $P(Z>2)$。`,
      hints: [
        String.raw`用卷积公式 $f_Z(z)=\int_{-\infty}^{+\infty}f_X(x)f_Y(z-x)\,\mathrm{d}x$；被积函数非零要求 $x>0$ 且 $z-x>0$，即 $0<x<z$。`,
        String.raw`$P(Z>2)=\int_2^{+\infty}f_Z(z)\,\mathrm{d}z$；也可先写出 $F_Z(z)=1-(1+z)e^{-z}$ 再算 $1-F_Z(2)$。`],
      steps: [
        { text: String.raw`当 $z\le0$ 时 $f_Z(z)=0$；当 $z>0$ 时 $f_Z(z)=\int_0^z e^{-x}e^{-(z-x)}\,\mathrm{d}x=\int_0^z e^{-z}\,\mathrm{d}x=ze^{-z}$`, points: 9 },
        { text: String.raw`故 $f_Z(z)=ze^{-z}\ (z>0)$，$z\le0$ 时为 $0$，即 $Z\sim\Gamma(2,1)$`, points: 4 },
        { text: String.raw`$P(Z>2)=\int_2^{+\infty}ze^{-z}\,\mathrm{d}z=\left[-(z+1)e^{-z}\right]_2^{+\infty}=3e^{-2}$`, points: 7 },
      ],
      answer: String.raw`由独立性，$Z=X+Y$ 的概率密度由卷积公式给出：
$$f_Z(z)=\int_{-\infty}^{+\infty}f_X(x)f_Y(z-x)\,\mathrm{d}x.$$
当 $z\le0$ 时，$x>0$ 与 $z-x>0$ 不能同时成立，故 $f_Z(z)=0$。当 $z>0$ 时，被积函数非零当且仅当 $0<x<z$，于是
$$f_Z(z)=\int_0^ze^{-x}e^{-(z-x)}\,\mathrm{d}x=\int_0^ze^{-z}\,\mathrm{d}x=ze^{-z}.$$
所以
$$f_Z(z)=\begin{cases}ze^{-z},&z>0,\\0,&z\le0.\end{cases}$$
这是形状参数 $2$、尺度参数 $1$ 的 Gamma 分布密度，即 $Z\sim\Gamma(2,1)$。

求概率：
$$P(Z>2)=\int_2^{+\infty}ze^{-z}\,\mathrm{d}z.$$
由分部积分，$\int ze^{-z}\,\mathrm{d}z=-(z+1)e^{-z}+C$，故
$$P(Z>2)=\left[-(z+1)e^{-z}\right]_2^{+\infty}=0-\bigl(-3e^{-2}\bigr)=3e^{-2}\approx0.406006.$$`,
      explanation: String.raw`$n$ 个相互独立、同服从 $\mathrm{Exp}(\lambda)$ 的随机变量之和服从 $\Gamma(n,\lambda)$；本题 $n=2,\lambda=1$。也可用分布函数法：$F_Z(z)=1-(1+z)e^{-z}\ (z>0)$。`,
    },
    {
      id: "prob-e07",
      subject: "概率论与数理统计",
      chapter: "上册 第二章 随机变量及其分布函数",
      source: "邓集贤等《概率论及数理统计》第四版 上册 第二章 §2.4 随机变量的线性变换",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $X,Y$ 相互独立且都服从标准正态分布 $N(0,1)$，令 $U=X+Y$，$V=X-Y$。求 $(U,V)$ 的联合概率密度，证明 $U$ 与 $V$ 相互独立，并求 $P(X^2+Y^2\le1)$。`,
      hints: [
        String.raw`$(X,Y)$ 的联合密度为 $f(x,y)=\frac1{2\pi}e^{-(x^2+y^2)/2}$；反解 $x=\frac{u+v}2$，$y=\frac{u-v}2$，雅可比行列式绝对值 $\left|\frac{\partial(x,y)}{\partial(u,v)}\right|=\frac12$。`,
        String.raw`代入化简得 $x^2+y^2=\frac{u^2+v^2}{2}$，联合密度可分解为 $u$ 的函数与 $v$ 的函数的乘积，从而独立。`,
        String.raw`$P(X^2+Y^2\le1)$ 用极坐标计算：$\int_0^{2\pi}\int_0^1\frac1{2\pi}e^{-r^2/2}r\,\mathrm{d}r\,\mathrm{d}\theta$。`],
      steps: [
        { text: String.raw`反解 $x=\frac{u+v}2,\ y=\frac{u-v}2$，$x^2+y^2=\frac{u^2+v^2}2$，雅可比绝对值 $\frac12$`, points: 5 },
        { text: String.raw`$g(u,v)=\frac1{2\pi}e^{-(u^2+v^2)/4}\cdot\frac12=\frac1{4\pi}e^{-u^2/4}e^{-v^2/4}$`, points: 5 },
        { text: String.raw`$g(u,v)=\left[\frac1{\sqrt{4\pi}}e^{-u^2/4}\right]\left[\frac1{\sqrt{4\pi}}e^{-v^2/4}\right]$，故 $U\sim N(0,2)$，$V\sim N(0,2)$ 且相互独立`, points: 5 },
        { text: String.raw`极坐标：$P(X^2+Y^2\le1)=\int_0^{2\pi}\int_0^1\frac1{2\pi}e^{-r^2/2}r\,\mathrm{d}r\,\mathrm{d}\theta=\int_0^1re^{-r^2/2}\,\mathrm{d}r=1-e^{-1/2}\approx0.393469$`, points: 5 },
      ],
      answer: String.raw`$(X,Y)$ 的联合密度为
$$f(x,y)=\frac1{2\pi}e^{-(x^2+y^2)/2}.$$
作变换 $u=x+y,\ v=x-y$，反解为
$$x=\frac{u+v}{2},\qquad y=\frac{u-v}{2}.$$
雅可比行列式
$$J=\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}\frac12&\frac12\\\frac12&-\frac12\end{vmatrix}=-\frac12,\qquad |J|=\frac12.$$
又
$$x^2+y^2=\frac{(u+v)^2+(u-v)^2}{4}=\frac{u^2+v^2}{2}.$$
所以 $(U,V)$ 的联合密度为
$$g(u,v)=f\left(\frac{u+v}{2},\frac{u-v}{2}\right)|J|=\frac1{2\pi}e^{-\frac{u^2+v^2}{4}}\cdot\frac12=\frac1{4\pi}e^{-u^2/4}e^{-v^2/4}.$$
它可以写成
$$g(u,v)=\left[\frac1{\sqrt{4\pi}}e^{-u^2/4}\right]\left[\frac1{\sqrt{4\pi}}e^{-v^2/4}\right],$$
其中 $\frac1{\sqrt{4\pi}}e^{-u^2/4}$ 是 $N(0,2)$ 的密度，$\frac1{\sqrt{4\pi}}e^{-v^2/4}$ 也是 $N(0,2)$ 的密度。因此 $U\sim N(0,2)$，$V\sim N(0,2)$，且 $g(u,v)=g_U(u)g_V(v)$，故 $U$ 与 $V$ 相互独立。

最后，用极坐标 $x=r\cos\theta$，$y=r\sin\theta$：
$$P(X^2+Y^2\le1)=\int_0^{2\pi}\int_0^1\frac1{2\pi}e^{-r^2/2}r\,\mathrm{d}r\,\mathrm{d}\theta=\int_0^1e^{-r^2/2}r\,\mathrm{d}r=\left[-e^{-r^2/2}\right]_0^1=1-e^{-1/2}\approx0.393469.$$`,
      explanation: String.raw`一般地，独立正态变量的非退化线性变换仍是正态；$U,V$ 的协方差 $\mathrm{Cov}(U,V)=D(X)-D(Y)=0$，且 $(U,V)$ 服从二维正态，故独立。`,
    },
    {
      id: "prob-e08",
      subject: "概率论与数理统计",
      chapter: "上册 第三章 随机变量的数字特征",
      source: "邓集贤等《概率论及数理统计》第四版 上册 第三章 §3.1 数学期望与方差",
      type: "essay",
      difficulty: 1,
      question: String.raw`设随机变量 $X$ 服从二项分布 $B(n,p)$（$0<p<1$）。用 $0$-$1$ 指示变量分解的方法证明：
$$E(X)=np,\qquad D(X)=np(1-p).$$`,
      hints: [
        String.raw`把 $n$ 次伯努利试验的结果记为 $X_i$：第 $i$ 次成功取 $X_i=1$，失败取 $X_i=0$，则 $X_i$ 相互独立且 $X_i\sim B(1,p)$，$X=\sum_{i=1}^nX_i$。`,
        String.raw`先算 $E(X_i)=p$，$E(X_i^2)=p$，$D(X_i)=p(1-p)$；再利用期望的线性性质与独立变量的方差可加性。`],
      steps: [
        { text: String.raw`分解 $X=\sum_{i=1}^nX_i$，其中 $X_i$ 相互独立，$P(X_i=1)=p,\ P(X_i=0)=1-p$`, points: 5 },
        { text: String.raw`$E(X_i)=0\cdot(1-p)+1\cdot p=p$，故 $E(X)=\sum_{i=1}^nE(X_i)=np$`, points: 6 },
        { text: String.raw`$E(X_i^2)=E(X_i)=p$（因 $X_i^2=X_i$），$D(X_i)=E(X_i^2)-[E(X_i)]^2=p-p^2=p(1-p)$`, points: 5 },
        { text: String.raw`由独立性，$D(X)=\sum_{i=1}^nD(X_i)=np(1-p)$`, points: 4 },
      ],
      answer: String.raw`把 $X$ 看作 $n$ 次独立重复试验中成功的次数，引入指示变量
$$X_i=\begin{cases}1,&\text{第 }i\text{ 次试验成功},\\0,&\text{第 }i\text{ 次试验失败},\end{cases}\qquad i=1,2,\cdots,n.$$
则 $X_1,X_2,\cdots,X_n$ 相互独立，且都服从 $0$-$1$ 分布（参数为 $p$），并且
$$X=X_1+X_2+\cdots+X_n.$$
对每个 $X_i$，
$$E(X_i)=0\cdot P(X_i=0)+1\cdot P(X_i=1)=p.$$
由期望的线性性质，
$$E(X)=\sum_{i=1}^nE(X_i)=np.$$
又因为 $X_i$ 只取 $0,1$，有 $X_i^2=X_i$，所以
$$E(X_i^2)=E(X_i)=p,\qquad D(X_i)=E(X_i^2)-[E(X_i)]^2=p-p^2=p(1-p).$$
由于 $X_1,\cdots,X_n$ 相互独立，方差具有可加性：
$$D(X)=D\left(\sum_{i=1}^nX_i\right)=\sum_{i=1}^nD(X_i)=np(1-p).$$`,
      explanation: String.raw`同一方法可求几何分布、超几何分布等的数字特征；关键是把复杂随机变量分解为相互独立的 $0$-$1$ 变量之和。`,
    },
    {
      id: "prob-e09",
      subject: "概率论与数理统计",
      chapter: "上册 第五章 极限定理",
      source: "邓集贤等《概率论及数理统计》第四版 上册 第五章 §5.1 大数定律与 §5.2 中心极限定理",
      type: "essay",
      difficulty: 1,
      question: String.raw`将一枚均匀硬币独立地抛掷 $10000$ 次，记正面出现的次数为 $X$。分别用切比雪夫不等式和中心极限定理估算概率 $P(4900\le X\le5100)$，并比较两个结果。`,
      hints: [
        String.raw`$X\sim B(10000,\frac12)$，$E(X)=5000$，$D(X)=10000\cdot\frac12\cdot\frac12=2500$，标准差 $\sqrt{D(X)}=50$。`,
        String.raw`切比雪夫不等式：$P(|X-E(X)|\ge\varepsilon)\le\frac{D(X)}{\varepsilon^2}$，即 $P(|X-E(X)|<\varepsilon)\ge1-\frac{D(X)}{\varepsilon^2}$；取 $\varepsilon=100$。`,
        String.raw`中心极限定理：$\frac{X-E(X)}{\sqrt{D(X)}}\approx N(0,1)$，故用标准正态分布函数 $\Phi$ 计算。`],
      steps: [
        { text: String.raw`$X\sim B(10000,\frac12)$，$E(X)=5000$，$D(X)=2500$，$\sigma=50$`, points: 4 },
        { text: String.raw`切比雪夫：$P(|X-5000|<100)\ge1-\dfrac{2500}{100^2}=1-\frac14=\frac34=0.75$`, points: 7 },
        { text: String.raw`中心极限定理：$P(4900\le X\le5100)=P(-2\le\frac{X-5000}{50}\le2)\approx\Phi(2)-\Phi(-2)=2\Phi(2)-1\approx0.9545$`, points: 7 },
        { text: String.raw`比较：切比雪夫只给出下界 $0.75$，中心极限定理给出更精确的近似值约 $0.9545$`, points: 2 },
      ],
      answer: String.raw`记 $X$ 为 $10000$ 次抛掷中正面出现的次数，则 $X\sim B(10000,\frac12)$，从而
$$E(X)=np=10000\times\frac12=5000,\qquad D(X)=np(1-p)=10000\times\frac12\times\frac12=2500,$$
标准差 $\sigma_X=50$。

(1) 用切比雪夫不等式。取 $\varepsilon=100$：
$$P(|X-5000|\ge100)\le\frac{D(X)}{100^2}=\frac{2500}{10000}=\frac14.$$
所以
$$P(4900\le X\le5100)\ge P(|X-5000|<100)\ge1-\frac14=\frac34=0.75.$$

(2) 用中心极限定理。由棣莫弗-拉普拉斯定理，$\frac{X-5000}{50}$ 近似服从 $N(0,1)$，故
$$P(4900\le X\le5100)=P\left(\frac{4900-5000}{50}\le\frac{X-5000}{50}\le\frac{5100-5000}{50}\right)\approx\Phi(2)-\Phi(-2)=2\Phi(2)-1.$$
查表 $\Phi(2)\approx0.9772$，所以
$$P(4900\le X\le5100)\approx2\times0.9772-1=0.9544\sim0.9545.$$
若作连续性修正，$\frac{5100.5-5000}{50}=2.01$，$\frac{4899.5-5000}{50}=-2.01$，近似值为 $2\Phi(2.01)-1\approx0.9556$，与上面接近。

(3) 比较：切比雪夫不等式只给出下界 $0.75$，不利用分布的具体形状；中心极限定理利用二项分布的正态近似，给出约 $0.9545$ 的近似值，精确得多。`,
      explanation: String.raw`切比雪夫不等式对任何具有有限方差的分布都成立，但结果通常较粗；中心极限定理在 $n$ 较大、$np$ 与 $n(1-p)$ 都不太小时近似效果很好。`,
    },
    {
      id: "prob-e10",
      subject: "概率论与数理统计",
      chapter: "下册 第六章 数理统计的基本概念",
      source: "邓集贤等《概率论及数理统计》第四版 下册 第六章 §6.3 抽样分布定理",
      type: "essay",
      difficulty: 2,
      question: String.raw`设 $X_1,X_2,\cdots,X_9$ 是来自正态总体 $N(0,3^2)$ 的简单随机样本，$\bar X=\frac19\sum_{i=1}^9X_i$，$S^2=\frac1{9-1}\sum_{i=1}^9(X_i-\bar X)^2$。求 $\bar X$、$S^2$ 的分布，并指出 $T=\frac{3\bar X}{S}$ 服从什么分布。`,
      hints: [
        String.raw`正态总体样本均值 $\bar X\sim N(\mu,\frac{\sigma^2}n)$；这里 $\mu=0,\ \sigma=3,\ n=9$。`,
        String.raw`$\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$；且 $\bar X$ 与 $S^2$ 相互独立。`,
        String.raw`$t$ 分布定义：若 $Z\sim N(0,1)$，$Y\sim\chi^2(k)$，$Z$ 与 $Y$ 独立，则 $\frac{Z}{\sqrt{Y/k}}\sim t(k)$。`],
      steps: [
        { text: String.raw`$\bar X\sim N\left(0,\frac{3^2}{9}\right)=N(0,1)$`, points: 5 },
        { text: String.raw`$\frac{(9-1)S^2}{3^2}=\frac{8S^2}{9}\sim\chi^2(8)$`, points: 6 },
        { text: String.raw`正态样本下 $\bar X$ 与 $S^2$ 相互独立`, points: 3 },
        { text: String.raw`$T=\frac{3\bar X}{S}=\frac{\bar X}{S/3}=\frac{\bar X}{\sqrt{\frac{8S^2/9}{8}}}$，其中 $Z=\bar X\sim N(0,1)$，$Y=\frac{8S^2}{9}\sim\chi^2(8)$ 且独立，故 $T\sim t(8)$`, points: 6 },
      ],
      answer: String.raw`总体 $X\sim N(\mu,\sigma^2)$，其中 $\mu=0$，$\sigma=3$，样本容量 $n=9$。

(1) 样本均值的分布：
$$\bar X\sim N\left(\mu,\frac{\sigma^2}{n}\right)=N\left(0,\frac{9}{9}\right)=N(0,1).$$

(2) 样本方差的分布：对正态总体，
$$\frac{(n-1)S^2}{\sigma^2}=\frac{8S^2}{9}\sim\chi^2(n-1)=\chi^2(8).$$
注意是 $\frac{8S^2}{9}$ 服从 $\chi^2(8)$，而不是 $S^2$ 本身服从卡方分布。

(3) 由正态总体抽样分布定理，$\bar X$ 与 $S^2$ 相互独立。令
$$Z=\bar X\sim N(0,1),\qquad Y=\frac{8S^2}{9}\sim\chi^2(8).$$
则 $Z$ 与 $Y$ 独立，且
$$\sqrt{\frac{Y}{8}}=\sqrt{\frac{8S^2/9}{8}}=\sqrt{\frac{S^2}{9}}=\frac S3.$$
由 $t$ 分布的定义，
$$T=\frac{Z}{\sqrt{Y/8}}=\frac{\bar X}{S/3}=\frac{3\bar X}{S}\sim t(8).$$`,
      explanation: String.raw`常见错误是把 $\frac{(n-1)S^2}{\sigma^2}$ 写成 $\frac{nS^2}{\sigma^2}$；样本方差分母是 $n-1$，自由度也是 $n-1$。`,
    },
    {
      id: "prob-e11",
      subject: "概率论与数理统计",
      chapter: "下册 第七章 参数估计",
      source: "邓集贤等《概率论及数理统计》第四版 下册 第七章 §7.1 矩法与极大似然法",
      type: "essay",
      difficulty: 2,
      question: String.raw`设总体 $X$ 的概率密度为
$$f(x;\theta)=\begin{cases}\theta x^{\theta-1},&0<x<1,\\0,&\text{其他},\end{cases}\qquad \theta>0,$$
$X_1,X_2,\cdots,X_n$ 是来自该总体的简单随机样本。求 $\theta$ 的矩估计量 $\hat\theta_{\mathrm{MM}}$ 与极大似然估计量 $\hat\theta_{\mathrm{MLE}}$。`,
      hints: [
        String.raw`矩估计：先求总体均值 $E(X)=\int_0^1x\cdot\theta x^{\theta-1}\,\mathrm{d}x=\frac{\theta}{\theta+1}$，令 $E(X)=\bar X$ 解出 $\theta$。`,
        String.raw`似然函数 $L(\theta)=\prod_{i=1}^n\theta x_i^{\theta-1}=\theta^n\left(\prod_{i=1}^nx_i\right)^{\theta-1}$；取对数 $l(\theta)=n\ln\theta+(\theta-1)\sum_{i=1}^n\ln x_i$，令 $l'(\theta)=0$。`],
      steps: [
        { text: String.raw`$E(X)=\int_0^1\theta x^\theta\,\mathrm{d}x=\frac{\theta}{\theta+1}$`, points: 5 },
        { text: String.raw`令 $\frac{\theta}{\theta+1}=\bar X$，解得矩估计量 $\hat\theta_{\mathrm{MM}}=\frac{\bar X}{1-\bar X}$`, points: 5 },
        { text: String.raw`似然函数 $L(\theta)=\theta^n(\prod_{i=1}^nx_i)^{\theta-1}$，对数似然 $l(\theta)=n\ln\theta+(\theta-1)\sum_{i=1}^n\ln x_i$`, points: 4 },
        { text: String.raw`令 $l'(\theta)=\frac n\theta+\sum_{i=1}^n\ln x_i=0$，得 $\hat\theta_{\mathrm{MLE}}=-\frac{n}{\sum_{i=1}^n\ln X_i}$；又 $l''(\theta)=-\frac n{\theta^2}<0$，确为极大值`, points: 6 },
      ],
      answer: String.raw`(1) 矩估计。总体的一阶原点矩为
$$E(X)=\int_0^1x\cdot\theta x^{\theta-1}\,\mathrm{d}x=\theta\int_0^1x^\theta\,\mathrm{d}x=\frac{\theta}{\theta+1}.$$
令总体均值等于样本均值：
$$\frac{\theta}{\theta+1}=\bar X\quad\Longrightarrow\quad \theta=\bar X(1+\theta)\quad\Longrightarrow\quad \theta(1-\bar X)=\bar X,$$
故矩估计量为
$$\hat\theta_{\mathrm{MM}}=\frac{\bar X}{1-\bar X}.$$

(2) 极大似然估计。设样本观测值为 $x_1,x_2,\cdots,x_n\in(0,1)$，似然函数为
$$L(\theta)=\prod_{i=1}^nf(x_i;\theta)=\prod_{i=1}^n\theta x_i^{\theta-1}=\theta^n\left(\prod_{i=1}^nx_i\right)^{\theta-1}.$$
取对数得对数似然函数
$$l(\theta)=\ln L(\theta)=n\ln\theta+(\theta-1)\sum_{i=1}^n\ln x_i.$$
对 $\theta$ 求导并令其为零：
$$l'(\theta)=\frac n\theta+\sum_{i=1}^n\ln x_i=0\quad\Longrightarrow\quad \hat\theta=-\frac{n}{\sum_{i=1}^n\ln x_i}.$$
又
$$l''(\theta)=-\frac n{\theta^2}<0,$$
所以 $\hat\theta$ 是 $l(\theta)$ 的极大值点。故极大似然估计量为
$$\hat\theta_{\mathrm{MLE}}=-\frac{n}{\sum_{i=1}^n\ln X_i}.$$`,
      explanation: String.raw`注意 $0<X_i<1$ 时 $\ln X_i<0$，所以 $-\frac{n}{\sum\ln X_i}>0$，估计量取值合理。同一个参数的矩估计与极大似然估计不一定相同。`,
    },
    {
      id: "prob-e12",
      subject: "概率论与数理统计",
      chapter: "下册 第七章 参数估计",
      source: "邓集贤等《概率论及数理统计》第四版 下册 第七章 §7.2 无偏性与优效性",
      type: "essay",
      difficulty: 3,
      question: String.raw`设总体 $X$ 服从均匀分布 $U(0,\theta)$（$\theta>0$），$X_1,X_2,\cdots,X_n$ 是简单随机样本，$X_{(n)}=\max\{X_1,\cdots,X_n\}$。考虑 $\theta$ 的两个估计量
$$\hat\theta_1=2\bar X,\qquad \hat\theta_2=\frac{n+1}{n}X_{(n)}.$$
证明二者都是 $\theta$ 的无偏估计，并比较它们的有效性。`,
      hints: [
        String.raw`$E(X)=\frac{\theta}{2}$，$D(X)=\frac{\theta^2}{12}$，故 $E(\hat\theta_1)=\theta$，$D(\hat\theta_1)=\frac{\theta^2}{3n}$。`,
        String.raw`先求 $X_{(n)}$ 的分布：$F_{X_{(n)}}(x)=\left(\frac x\theta\right)^n$（$0<x<\theta$），密度 $f_{X_{(n)}}(x)=\frac{nx^{n-1}}{\theta^n}$；算 $E(X_{(n)})$ 与 $D(X_{(n)})$。`,
        String.raw`$E(X_{(n)})=\frac{n}{n+1}\theta$，$E(X_{(n)}^2)=\frac{n}{n+2}\theta^2$，从而 $D(X_{(n)})=\frac{n\theta^2}{(n+1)^2(n+2)}$。`],
      steps: [
        { text: String.raw`$E(X)=\frac\theta2$，$E(\hat\theta_1)=2E(\bar X)=\theta$；$D(\hat\theta_1)=4\frac{\theta^2}{12n}=\frac{\theta^2}{3n}$`, points: 5 },
        { text: String.raw`$F_{X_{(n)}}(x)=(\frac x\theta)^n$，$f_{X_{(n)}}(x)=\frac{nx^{n-1}}{\theta^n}\ (0<x<\theta)$`, points: 5 },
        { text: String.raw`$E(X_{(n)})=\int_0^\theta x\frac{nx^{n-1}}{\theta^n}\,\mathrm{d}x=\frac{n}{n+1}\theta$，故 $E(\hat\theta_2)=\frac{n+1}{n}E(X_{(n)})=\theta$`, points: 5 },
        { text: String.raw`$E(X_{(n)}^2)=\frac{n}{n+2}\theta^2$，$D(X_{(n)})=\frac{n\theta^2}{(n+1)^2(n+2)}$，故 $D(\hat\theta_2)=\frac{\theta^2}{n(n+2)}$`, points: 3 },
        { text: String.raw`当 $n>1$ 时 $\frac1{n(n+2)}<\frac13$，故 $D(\hat\theta_2)<D(\hat\theta_1)$，$\hat\theta_2$ 比 $\hat\theta_1$ 更有效（相对效率 $\frac{D(\hat\theta_1)}{D(\hat\theta_2)}=\frac{n+2}{3}$）`, points: 2 },
      ],
      answer: String.raw`(1) 先看 $\hat\theta_1=2\bar X$。因为 $X\sim U(0,\theta)$，
$$E(X)=\frac{\theta}{2},\qquad D(X)=\frac{\theta^2}{12}.$$
所以
$$E(\hat\theta_1)=2E(\bar X)=2\cdot\frac{\theta}{2}=\theta,$$
即 $\hat\theta_1$ 是 $\theta$ 的无偏估计，且
$$D(\hat\theta_1)=4D(\bar X)=4\cdot\frac{D(X)}{n}=4\cdot\frac{\theta^2}{12n}=\frac{\theta^2}{3n}.$$

(2) 再求 $X_{(n)}$ 的分布。对 $0<x<\theta$，
$$F_{X_{(n)}}(x)=P(X_1\le x,\cdots,X_n\le x)=\prod_{i=1}^nP(X_i\le x)=\left(\frac x\theta\right)^n,$$
故密度为
$$f_{X_{(n)}}(x)=\frac{nx^{n-1}}{\theta^n},\qquad 0<x<\theta.$$
于是
$$E(X_{(n)})=\int_0^\theta x\cdot\frac{nx^{n-1}}{\theta^n}\,\mathrm{d}x=\frac{n}{\theta^n}\cdot\frac{\theta^{n+1}}{n+1}=\frac{n}{n+1}\theta,$$
所以
$$E(\hat\theta_2)=\frac{n+1}{n}E(X_{(n)})=\theta,$$
即 $\hat\theta_2$ 也是 $\theta$ 的无偏估计。

(3) 计算 $\hat\theta_2$ 的方差：
$$E(X_{(n)}^2)=\int_0^\theta x^2\cdot\frac{nx^{n-1}}{\theta^n}\,\mathrm{d}x=\frac{n}{\theta^n}\cdot\frac{\theta^{n+2}}{n+2}=\frac{n}{n+2}\theta^2,$$
$$D(X_{(n)})=E(X_{(n)}^2)-[E(X_{(n)})]^2=\frac{n}{n+2}\theta^2-\frac{n^2}{(n+1)^2}\theta^2=\frac{n\theta^2}{(n+1)^2(n+2)}.$$
因此
$$D(\hat\theta_2)=\frac{(n+1)^2}{n^2}D(X_{(n)})=\frac{(n+1)^2}{n^2}\cdot\frac{n\theta^2}{(n+1)^2(n+2)}=\frac{\theta^2}{n(n+2)}.$$

比较：当 $n>1$ 时，
$$\frac{D(\hat\theta_2)}{D(\hat\theta_1)}=\frac{\theta^2/[n(n+2)]}{\theta^2/(3n)}=\frac3{n+2}<1,$$
所以 $D(\hat\theta_2)<D(\hat\theta_1)$，$\hat\theta_2$ 比 $\hat\theta_1$ 更有效；相对效率为
$$\frac{D(\hat\theta_1)}{D(\hat\theta_2)}=\frac{n+2}{3}.$$
当 $n=1$ 时二者方差都为 $\theta^2/3$。`,
      explanation: String.raw`一般地，均匀分布 $U(0,\theta)$ 的最大似然估计是 $X_{(n)}$（有偏），而 $\frac{n+1}{n}X_{(n)}$ 是它的无偏修正；$(n+2)/(3)$ 说明 $n$ 越大 $\hat\theta_2$ 的优势越明显。`,
    },
    {
      id: "prob-e13",
      subject: "概率论与数理统计",
      chapter: "下册 第七章 参数估计",
      source: "邓集贤等《概率论及数理统计》第四版 下册 第七章 §7.4 区间估计（正态总体均值）",
      type: "essay",
      difficulty: 1,
      question: String.raw`从某正态总体中抽取容量 $n=16$ 的样本，测得样本均值 $\bar x=10.2$，样本标准差 $s=0.4$（总体方差未知）。求总体均值 $\mu$ 的置信水平为 $0.95$ 的置信区间。（已知 $t_{0.025}(15)=2.131$。）`,
      hints: [
        String.raw`总体方差未知时，用枢轴量 $T=\frac{\bar X-\mu}{S/\sqrt n}\sim t(n-1)$。`,
        String.raw`置信区间为 $\left(\bar x-t_{\alpha/2}(n-1)\frac{s}{\sqrt n},\ \bar x+t_{\alpha/2}(n-1)\frac{s}{\sqrt n}\right)$，这里 $1-\alpha=0.95$，$\alpha/2=0.025$。`],
      steps: [
        { text: String.raw`枢轴量 $T=\frac{\bar X-\mu}{S/\sqrt n}\sim t(n-1)=t(15)$，$P(-t_{0.025}(15)<T<t_{0.025}(15))=0.95$`, points: 6 },
        { text: String.raw`由 $\left|\frac{\bar X-\mu}{S/\sqrt n}\right|<t_{\alpha/2}$ 解出 $\bar X-t_{\alpha/2}\frac S{\sqrt n}<\mu<\bar X+t_{\alpha/2}\frac S{\sqrt n}$`, points: 5 },
        { text: String.raw`代入 $\bar x=10.2,\ s=0.4,\ n=16,\ t_{0.025}(15)=2.131$，误差限 $2.131\times\frac{0.4}{4}=0.2131$`, points: 5 },
        { text: String.raw`置信区间 $(10.2-0.2131,\ 10.2+0.2131)=(9.9869,\ 10.4131)$`, points: 4 },
      ],
      answer: String.raw`由于总体方差 $\sigma^2$ 未知，选用枢轴量
$$T=\frac{\bar X-\mu}{S/\sqrt n}\sim t(n-1).$$
当置信水平 $1-\alpha=0.95$ 时，$\alpha/2=0.025$，自由度 $n-1=15$，由
$$P\left(-t_{0.025}(15)<\frac{\bar X-\mu}{S/\sqrt n}<t_{0.025}(15)\right)=0.95$$
解得
$$P\left(\bar X-t_{0.025}(15)\frac{S}{\sqrt n}<\mu<\bar X+t_{0.025}(15)\frac{S}{\sqrt n}\right)=0.95.$$
因此 $\mu$ 的置信水平为 $0.95$ 的置信区间为
$$\left(\bar x-t_{0.025}(15)\frac{s}{\sqrt n},\ \bar x+t_{0.025}(15)\frac{s}{\sqrt n}\right).$$
代入 $\bar x=10.2$，$s=0.4$，$n=16$，$\sqrt n=4$，$t_{0.025}(15)=2.131$：
$$\text{误差限}=2.131\times\frac{0.4}{4}=2.131\times0.1=0.2131.$$
所以置信区间为
$$(10.2-0.2131,\ 10.2+0.2131)=(9.9869,\ 10.4131).$$`,
      explanation: String.raw`置信区间的含义：重复抽样构造的区间中约有 $95\%$ 包含 $\mu$，并不是“$\mu$ 以 $0.95$ 的概率落在 $(9.9869,10.4131)$ 内”。若总体方差已知，应改用 $u$（标准正态）分位数。`,
    },
    {
      id: "prob-e14",
      subject: "概率论与数理统计",
      chapter: "下册 第八章 假设检验",
      source: "邓集贤等《概率论及数理统计》第四版 下册 第八章 §8.2 参数假设检验（正态总体数学期望的检验）",
      type: "essay",
      difficulty: 1,
      question: String.raw`某包装机灌装饮料，标准规格为每罐平均净含量 $\mu_0=500$ ml。现随机抽取 $9$ 罐，测得样本均值 $\bar x=496$ ml，样本标准差 $s=3$ ml。设净含量服从正态分布，在显著性水平 $\alpha=0.05$ 下检验：

(1) $H_0:\mu=500$，$H_1:\mu\neq500$；

(2) 若取单侧检验 $H_0:\mu\ge500$，$H_1:\mu<500$，结论如何？
（已知 $t_{0.025}(8)=2.306$，$t_{0.05}(8)=1.860$，$t_{0.005}(8)=3.355$。）`,
      hints: [
        String.raw`总体方差未知，检验均值用 $t$ 检验，统计量 $t=\frac{\bar X-\mu_0}{S/\sqrt n}\sim t(n-1)$（$H_0$ 成立时）。`,
        String.raw`双侧检验拒绝域 $|t|\ge t_{\alpha/2}(n-1)$；左侧检验拒绝域 $t\le-t_\alpha(n-1)$。`,
        String.raw`$\sqrt n=3$，$s/\sqrt n=3/3=1$，故 $t=\frac{496-500}{1}=-4$。`],
      steps: [
        { text: String.raw`$H_0:\mu=500$ 成立时，$t=\frac{\bar X-500}{S/\sqrt9}\sim t(8)$；代入得 $t=\frac{496-500}{3/3}=-4$`, points: 6 },
        { text: String.raw`双侧检验拒绝域 $|t|\ge t_{0.025}(8)=2.306$；$|t|=4>2.306$，拒绝 $H_0$，认为平均净含量不为 $500$ ml`, points: 7 },
        { text: String.raw`左侧检验拒绝域 $t\le-t_{0.05}(8)=-1.860$；$-4<-1.860$，拒绝 $H_0$，认为平均净含量低于 $500$ ml`, points: 5 },
        { text: String.raw`由 $|t|=4>t_{0.005}(8)=3.355$ 知双侧检验的 $p$ 值 $<0.01$`, points: 2 },
      ],
      answer: String.raw`设净含量 $X\sim N(\mu,\sigma^2)$，$\sigma^2$ 未知，$n=9$，$\bar x=496$，$s=3$，$\mu_0=500$。

(1) 双侧检验 $H_0:\mu=500$，$H_1:\mu\ne500$。当 $H_0$ 成立时，
$$t=\frac{\bar X-\mu_0}{S/\sqrt n}\sim t(n-1)=t(8).$$
代入数据：
$$t=\frac{496-500}{3/\sqrt9}=\frac{-4}{1}=-4.$$
拒绝域为 $|t|\ge t_{0.025}(8)=2.306$。因为
$$|t|=4>2.306,$$
所以拒绝 $H_0$，接受 $H_1$，即在 $\alpha=0.05$ 下认为该包装机灌装的平均净含量不等于 $500$ ml。又 $|t|=4>t_{0.005}(8)=3.355$，故 $p$ 值小于 $0.01$，证据较强。

(2) 单侧检验 $H_0:\mu\ge500$，$H_1:\mu<500$。拒绝域为
$$t\le-t_{0.05}(8)=-1.860.$$
由于 $-4<-1.860$，拒绝 $H_0$，接受 $H_1$，即在 $\alpha=0.05$ 下认为平均净含量显著低于 $500$ ml。`,
      explanation: String.raw`双侧检验与单侧检验的临界值不同：双侧用 $\alpha/2$ 分位数，单侧用 $\alpha$ 分位数。样本均值低于 $\mu_0$ 时应看左侧拒绝域；若样本均值高于 $\mu_0$，左侧检验不能拒绝 $H_0$。`,
    },
    {
      id: "prob-e15",
      subject: "概率论与数理统计",
      chapter: "下册 第九章 回归分析与方差分析",
      source: "邓集贤等《概率论及数理统计》第四版 下册 第九章 §9.1 线性回归分析、§9.2 最小二乘法估计",
      type: "essay",
      difficulty: 2,
      question: String.raw`对变量 $X,Y$ 进行 $5$ 次观测，得数据
$$\begin{array}{c|ccccc}x_i&1&2&3&4&5\\\hline y_i&2&4&5&4&5\end{array}$$
建立一元线性回归模型 $y=\beta_0+\beta_1x+\varepsilon$，$\varepsilon\sim N(0,\sigma^2)$。求 $\beta_0,\beta_1$ 的最小二乘估计，写出回归直线；求误差方差 $\sigma^2$ 的无偏估计 $\hat\sigma^2$ 与决定系数 $R^2$，并预测 $x=6$ 时的 $y$ 值。`,
      hints: [
        String.raw`记 $\bar x=3$，$\bar y=4$；$L_{xx}=\sum(x_i-\bar x)^2$，$L_{xy}=\sum(x_i-\bar x)(y_i-\bar y)$，$L_{yy}=\sum(y_i-\bar y)^2$。`,
        String.raw`$\hat\beta_1=\frac{L_{xy}}{L_{xx}}$，$\hat\beta_0=\bar y-\hat\beta_1\bar x$；残差平方和 $Q=L_{yy}-\hat\beta_1L_{xy}$，$\hat\sigma^2=\frac{Q}{n-2}$，$R^2=\frac{\hat\beta_1L_{xy}}{L_{yy}}=1-\frac{Q}{L_{yy}}$。`],
      steps: [
        { text: String.raw`$\bar x=3,\ \bar y=4$；$L_{xx}=4+1+0+1+4=10$，$L_{xy}=4+0+0+0+2=6$，$L_{yy}=4+0+1+0+1=6$`, points: 6 },
        { text: String.raw`$\hat\beta_1=\frac{L_{xy}}{L_{xx}}=\frac6{10}=0.6$，$\hat\beta_0=\bar y-\hat\beta_1\bar x=4-0.6\times3=2.2$，回归直线 $\hat y=2.2+0.6x$`, points: 6 },
        { text: String.raw`$Q=L_{yy}-\hat\beta_1L_{xy}=6-0.6\times6=2.4$，$\hat\sigma^2=\frac Q{n-2}=\frac{2.4}3=0.8$`, points: 4 },
        { text: String.raw`$R^2=\frac{\hat\beta_1L_{xy}}{L_{yy}}=\frac{3.6}6=0.6$；$x=6$ 时 $\hat y=2.2+0.6\times6=5.8$`, points: 4 },
      ],
      answer: String.raw`(1) 计算基本量：$n=5$，$\bar x=\frac{1+2+3+4+5}{5}=3$，$\bar y=\frac{2+4+5+4+5}{5}=4$。列表：
$$\begin{array}{c|ccccc}x_i&1&2&3&4&5\\\hline x_i-\bar x&-2&-1&0&1&2\\y_i-\bar y&-2&0&1&0&1\\(x_i-\bar x)^2&4&1&0&1&4\\(x_i-\bar x)(y_i-\bar y)&4&0&0&0&2\\(y_i-\bar y)^2&4&0&1&0&1\end{array}$$
所以
$$L_{xx}=\sum(x_i-\bar x)^2=10,\qquad L_{xy}=\sum(x_i-\bar x)(y_i-\bar y)=6,\qquad L_{yy}=\sum(y_i-\bar y)^2=6.$$
最小二乘估计为
$$\hat\beta_1=\frac{L_{xy}}{L_{xx}}=\frac{6}{10}=0.6,\qquad \hat\beta_0=\bar y-\hat\beta_1\bar x=4-0.6\times3=2.2.$$
故回归直线为
$$\hat y=2.2+0.6x.$$

(2) 残差平方和
$$Q=\sum_{i=1}^5(y_i-\hat y_i)^2=L_{yy}-\hat\beta_1L_{xy}=6-0.6\times6=2.4.$$
误差方差的无偏估计为
$$\hat\sigma^2=\frac{Q}{n-2}=\frac{2.4}{5-2}=\frac{2.4}{3}=0.8.$$
决定系数
$$R^2=\frac{\hat\beta_1L_{xy}}{L_{yy}}=\frac{0.6\times6}{6}=0.6,$$
说明 $y$ 的样本变异中约有 $60\%$ 可由 $x$ 的线性回归解释。

(3) 当 $x=6$ 时，预测值
$$\hat y=2.2+0.6\times6=2.2+3.6=5.8.$$`,
      explanation: String.raw`一元线性回归中 $\hat\beta_1$ 与 $L_{xy}$ 同号：$L_{xy}>0$ 时回归直线上升。$R^2$ 越接近 $1$，线性拟合越好；$R^2=0.6$ 属中等拟合。`,
    },
  ];

  window.QUESTION_BANK = (window.QUESTION_BANK || []).concat(list);
})();
