import { ISettingRegistry } from '@jupyterlab/settingregistry';
import { update_empinken_settings } from '../empinken_commands';

const values: { [key: string]: string | boolean } = {
  activity_color: 'lightblue',
  activity_dark_color: '#284b63',
  activity_render: true,
  solution_color: 'lightgreen',
  solution_dark_color: '#285c38',
  solution_render: true,
  learner_color: 'lightyellow',
  learner_dark_color: '#605322',
  learner_render: true,
  tutor_color: 'lightpink',
  tutor_dark_color: '#713640',
  tutor_render: false
};

const settings = {
  get: (key: string) => ({ composite: values[key] })
} as unknown as ISettingRegistry.ISettings;

const variable = (typ: string) =>
  document.body.style.getPropertyValue(`--iou-${typ}-bg-color`);

describe('update_empinken_settings', () => {
  it('uses the light colour settings in a light theme', () => {
    document.body.dataset.jpThemeLight = 'true';
    update_empinken_settings(settings, document.body);
    expect(variable('activity')).toBe('lightblue');
  });

  it('uses the dark colour settings in a dark theme', () => {
    document.body.dataset.jpThemeLight = 'false';
    update_empinken_settings(settings, document.body);
    expect(variable('activity')).toBe('#284b63');
  });

  it('keeps disabled backgrounds transparent in a dark theme', () => {
    document.body.dataset.jpThemeLight = 'false';
    update_empinken_settings(settings, document.body);
    expect(variable('tutor')).toBe('transparent');
  });
});
