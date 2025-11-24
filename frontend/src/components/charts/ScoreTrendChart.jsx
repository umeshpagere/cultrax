import PropTypes from 'prop-types';
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const ScoreTrendChart = ({ data }) => (
  <div className="h-64 w-full">
    <ResponsiveContainer>
      <LineChart data={data}>
        <XAxis dataKey="label" stroke="#7c8db5" />
        <YAxis stroke="#7c8db5" />
        <Tooltip contentStyle={{ background: '#0f1831', border: 'none' }} />
        <Line
          type="monotone"
          dataKey="score"
          stroke="#f0c674"
          strokeWidth={3}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

ScoreTrendChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      score: PropTypes.number.isRequired,
    }),
  ),
};

export default ScoreTrendChart;


