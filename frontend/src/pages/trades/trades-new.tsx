import { mdiChartTimelineVariant } from '@mdi/js'
import Head from 'next/head'
import React, { ReactElement } from 'react'
import CardBox from '../../components/CardBox'
import LayoutAuthenticated from '../../layouts/Authenticated'
import SectionMain from '../../components/SectionMain'
import SectionTitleLineWithButton from '../../components/SectionTitleLineWithButton'
import { getPageTitle } from '../../config'

import { Field, Form, Formik } from 'formik'
import FormField from '../../components/FormField'
import BaseDivider from '../../components/BaseDivider'
import BaseButtons from '../../components/BaseButtons'
import BaseButton from '../../components/BaseButton'
import FormCheckRadio from '../../components/FormCheckRadio'
import FormCheckRadioGroup from '../../components/FormCheckRadioGroup'
import { SwitchField } from '../../components/SwitchField'

import { SelectField } from '../../components/SelectField'
import {RichTextField} from "../../components/RichTextField";

import { create } from '../../stores/trades/tradesSlice'
import { useAppDispatch } from '../../stores/hooks'
import { useRouter } from 'next/router'

const initialValues = {

    user: '',

    organization: '',

    instrument: '',

    buy_sell: 'Buy',

    entry_price: '',

    exit_price: '',

    size: '',

    timestamp_in: '',

    timestamp_out: '',

    pnl: '',

    notes: '',

    order_flow_snapshot: '',

}

const TradesNew = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()

  const handleSubmit = async (data) => {
    await dispatch(create(data))
    await router.push('/trades/trades-list')
  }
  return (
    <>
      <Head>
        <title>{getPageTitle('New Item')}</title>
      </Head>
      <SectionMain>
        <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title="New Item" main>
        {''}
        </SectionTitleLineWithButton>
        <CardBox>
          <Formik
            initialValues={
                initialValues
            }
            onSubmit={(values) => handleSubmit(values)}
          >
            <Form>

  <FormField label="User" labelFor="user">
      <Field name="user" id="user" component={SelectField} options={[]} itemRef={'users'}></Field>
  </FormField>

  <FormField label="Organization" labelFor="organization">
      <Field name="organization" id="organization" component={SelectField} options={[]} itemRef={'organizations'}></Field>
  </FormField>

  <FormField
      label="Instrument"
  >
      <Field
          name="instrument"
          placeholder="Instrument"
      />
  </FormField>

  <FormField label="Buy/Sell" labelFor="buy_sell">
      <Field name="buy_sell" id="buy_sell" component="select">

        <option value="Buy">Buy</option>

        <option value="Sell">Sell</option>

      </Field>
  </FormField>

    <FormField
        label="EntryPrice"
    >
        <Field
            type="number"
            name="entry_price"
            placeholder="EntryPrice"
        />
    </FormField>

    <FormField
        label="ExitPrice"
    >
        <Field
            type="number"
            name="exit_price"
            placeholder="ExitPrice"
        />
    </FormField>

    <FormField
        label="Size"
    >
        <Field
            type="number"
            name="size"
            placeholder="Size"
        />
    </FormField>

  <FormField
      label="TimestampIn"
  >
      <Field
          type="datetime-local"
          name="timestamp_in"
          placeholder="TimestampIn"
      />
  </FormField>

  <FormField
      label="TimestampOut"
  >
      <Field
          type="datetime-local"
          name="timestamp_out"
          placeholder="TimestampOut"
      />
  </FormField>

    <FormField
        label="PnL"
    >
        <Field
            type="number"
            name="pnl"
            placeholder="PnL"
        />
    </FormField>

    <FormField label="Notes" hasTextareaHeight>
        <Field name="notes" as="textarea" placeholder="Notes" />
    </FormField>

  <FormField
      label="OrderFlowSnapshot"
  >
      <Field
          name="order_flow_snapshot"
          placeholder="OrderFlowSnapshot"
      />
  </FormField>

              <BaseDivider />
              <BaseButtons>
                <BaseButton type="submit" color="info" label="Submit" />
                <BaseButton type="reset" color="info" outline label="Reset" />
                <BaseButton type='reset' color='danger' outline label='Cancel' onClick={() => router.push('/trades/trades-list')}/>
              </BaseButtons>
            </Form>
          </Formik>
        </CardBox>
      </SectionMain>
    </>
  )
}

TradesNew.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated>
          {page}
      </LayoutAuthenticated>
  )
}

export default TradesNew
