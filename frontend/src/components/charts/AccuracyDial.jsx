import PropTypes from 'prop-types';
import { RadialBar, RadialBarChart, PolarAngleAxis } from 'recharts';

const AccuracyDial = ({ value }) => {
  const chartData = [{ name: 'Accuracy', value }];
  return (
    <div className="h-64">
      <RadialBarChart
        cx="50%"
        cy="50%"
        innerRadius="70%"
        outerRadius="100%"
        startAngle={180}
        endAngle={0}
        barSize={18}
        data={chartData}
      >
        <PolarAngleAxis
          type="number"
          domain={[0, 100]}
          tick={false}
          angleAxisId={0}
        />
        <RadialBar
          minAngle={15}
          background
          clockWise
          dataKey="value"
          fill="#f0c674"
          cornerRadius={15}
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-white text-3xl font-semibold"
        >
          {`${value}%`}
        </text>
      </RadialBarChart>
    </div>
  );
};

AccuracyDial.propTypes = {
  value: PropTypes.number.isRequired,
};

export default AccuracyDial;


