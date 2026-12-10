import {
  backgroundColors,
  contentWidthArr,
  defaultArticleState,
  fontColors,
  fontFamilyOptions,
  fontSizeOptions,
  type ArticleStateType,
  type OptionType,
} from '@/constants/articleProps';
import { RadioGroup } from '@/ui/radio-group';
import { Select } from '@/ui/select';
import { Separator } from '@/ui/separator';
import { Text } from '@/ui/text';
import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
  articleState: ArticleStateType;
  onSave: (data: ArticleStateType) => void;
  onCancel: () => void;
};

export const ArticleParamsForm = ({
  articleState,
  onSave,
  onCancel,
}: ArticleParamsFormProps): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  const [articleStyles, setArticleStyles] = useState<ArticleStateType>(articleState);
  const rootRef = useRef<HTMLDivElement>(null);

  const toggle = (): void => setIsOpen(isOpen ? false : true);

  const createFieldChangeHandler =
    (field: keyof ArticleStateType) =>
    (value: OptionType): void => {
      setArticleStyles((previousStyles) => ({
        ...previousStyles,
        [field]: value,
      }));
    };

  useEffect((): void => setArticleStyles(articleState), [articleState]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent): void => {
      const target = e.target as Node;
      if (rootRef.current && !rootRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return (): void => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div ref={rootRef}>
      <ArrowButton isOpen={isOpen} onClick={toggle} />
      <aside
        className={clsx(styles.container, isOpen && styles.container_open)}
        onClick={(e) => e.stopPropagation()}
      >
        <form
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault();
            onSave({ ...articleStyles });
          }}
          onReset={() => {
            setArticleStyles(defaultArticleState);
            onCancel();
          }}
        >
          <Text as="h2" size={31} weight={800} uppercase>
            Задайте параметры
          </Text>

          <Select
            selected={articleStyles.fontFamilyOption}
            options={fontFamilyOptions}
            onChange={createFieldChangeHandler('fontFamilyOption')}
            title="Шрифт"
          />

          <RadioGroup
            name="font-size"
            selected={articleStyles.fontSizeOption}
            options={fontSizeOptions}
            onChange={createFieldChangeHandler('fontSizeOption')}
            title="Размер шрифта"
          />

          <Select
            selected={articleStyles.fontColor}
            options={fontColors}
            onChange={createFieldChangeHandler('fontColor')}
            title="Цвет шрифта"
          />

          <Separator />

          <Select
            selected={articleStyles.backgroundColor}
            options={backgroundColors}
            onChange={createFieldChangeHandler('backgroundColor')}
            title="Цвет фона"
          />

          <Select
            selected={articleStyles.contentWidth}
            options={contentWidthArr}
            onChange={createFieldChangeHandler('contentWidth')}
            title="Ширина контента"
          />

          <div className={styles.bottomContainer}>
            <Button title="Сбросить" htmlType="reset" type="clear" />
            <Button title="Применить" htmlType="submit" type="apply" />
          </div>
        </form>
      </aside>
    </div>
  );
};
