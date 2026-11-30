// ECharts の必要な部品だけを登録して共有する。
// `import * as echarts from "echarts"` は全機能(約1MB)を同梱してしまうため、
// 使用するグラフ種別・コンポーネントのみを個別に読み込む。
// 新しいグラフ種別やコンポーネント(markLine, visualMap 等)を使うときはここに追加する。
import * as echarts from "echarts/core";
import { BarChart, LineChart, PieChart, TreemapChart } from "echarts/charts";
import {
  DataZoomComponent,
  GridComponent,
  LegendComponent,
  TooltipComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([
  LineChart,
  BarChart,
  PieChart,
  TreemapChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  DataZoomComponent,
  CanvasRenderer,
]);

export { echarts };
